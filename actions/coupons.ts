"use server"

import { db } from "@/lib/firebase"
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where } from "firebase/firestore"
import { getAuth } from "firebase-admin/auth"
import { initFirebaseAdmin } from "@/lib/firebase-admin"
import { cookies } from "next/headers"
import type { Coupon } from "@/types"

initFirebaseAdmin()

// Helper to verify admin role
async function verifyAdmin() {
  // Check if db is properly initialized
  if (!db) {
    throw new Error("Database not initialized.")
  }

  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("__session")?.value

  if (!sessionCookie) {
    throw new Error("Authentication required.")
  }

  try {
    const decodedClaims = await getAuth().verifySessionCookie(sessionCookie, true)
    if (decodedClaims.role !== "admin") {
      throw new Error("Unauthorized: Admin access required.")
    }
    return decodedClaims.uid
  } catch (error) {
    console.error("Admin verification failed:", error)
    throw new Error("Authentication failed or unauthorized access.")
  }
}

/**
 * Fetches all coupons.
 */
export async function getCoupons(): Promise<Coupon[]> {
  // Check if db is properly initialized
  if (!db) {
    console.warn("Database not initialized")
    return []
  }

  try {
    await verifyAdmin() // Ensure only admins can fetch coupons

    const q = query(collection(db, "coupons"))
    const querySnapshot = await getDocs(q)
    const coupons: Coupon[] = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        validFrom: data.validFrom?.toDate ? data.validFrom.toDate() : data.validFrom,
        validTo: data.validTo?.toDate ? data.validTo.toDate() : data.validTo,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
      } as unknown as Coupon
    })
    return coupons
  } catch (error) {
    console.error("Error fetching coupons:", error)
    throw new Error(`Failed to fetch coupons: ${(error as Error).message}`)
  }
}

/**
 * Creates a new coupon.
 */
export async function createCoupon(couponData: Omit<Coupon, "id">) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  try {
    await verifyAdmin()

    const newCoupon = {
      ...couponData,
      usedCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      validFrom: couponData.validFrom ? new Date(couponData.validFrom) : undefined,
      validTo: couponData.validTo ? new Date(couponData.validTo) : undefined,
    }

    const docRef = await addDoc(collection(db, "coupons"), newCoupon)
    return { success: true, message: "Coupon created successfully!", couponId: docRef.id }
  } catch (error) {
    console.error("Error creating coupon:", error)
    return { success: false, message: `Failed to create coupon: ${(error as Error).message}` }
  }
}

/**
 * Updates an existing coupon.
 */
export async function updateCoupon(couponId: string, updates: Partial<Omit<Coupon, "id">>) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  try {
    await verifyAdmin()

    const updateData: any = {
      ...updates,
      updatedAt: new Date(),
    };

    if (updates.validFrom) {
      updateData.validFrom = new Date(updates.validFrom)
    }

    if (updates.validTo) {
      updateData.validTo = new Date(updates.validTo)
    }

    const couponRef = doc(db, "coupons", couponId)
    await updateDoc(couponRef, updateData)
    return { success: true, message: "Coupon updated successfully!" }
  } catch (error) {
    console.error("Error updating coupon:", error)
    return { success: false, message: `Failed to update coupon: ${(error as Error).message}` }
  }
}

/**
 * Deletes a coupon.
 */
export async function deleteCoupon(couponId: string) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  try {
    await verifyAdmin()

    await deleteDoc(doc(db, "coupons", couponId))
    return { success: true, message: "Coupon deleted successfully!" }
  } catch (error) {
    console.error("Error deleting coupon:", error)
    return { success: false, message: `Failed to delete coupon: ${(error as Error).message}` }
  }
}

/**
 * Applies a coupon code to a given total amount.
 * This is a client-callable function for checkout.
 */
export async function applyCoupon(couponCode: string, totalAmount: number) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  try {
    const q = query(
      collection(db, "coupons"),
      where("code", "==", couponCode.toUpperCase()),
      where("isActive", "==", true),
    )
    const querySnapshot = await getDocs(q)

    if (querySnapshot.empty) {
      return { success: false, message: "Invalid or inactive coupon code." }
    }

    const couponDoc = querySnapshot.docs[0]
    const couponData = couponDoc.data();
    const coupon = {
      id: couponDoc.id,
      ...couponData,
      validFrom: couponData.validFrom?.toDate ? couponData.validFrom.toDate() : couponData.validFrom,
      validTo: couponData.validTo?.toDate ? couponData.validTo.toDate() : couponData.validTo,
    } as unknown as Coupon

    // Check expiry date
    const now = new Date();
    if (coupon.validTo && now > coupon.validTo) {
      return { success: false, message: "Coupon has expired." }
    }

    if (coupon.validFrom && now < coupon.validFrom) {
      return { success: false, message: "Coupon is not yet valid." }
    }

    // Check usage limit
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { success: false, message: "Coupon usage limit reached." }
    }

    // Check minimum order amount
    if (coupon.minOrderValue && totalAmount < coupon.minOrderValue) {
      return { success: false, message: `Minimum order amount of ₹${coupon.minOrderValue.toLocaleString()} required.` }
    }

    let discountAmount = 0
    if (coupon.type === "percentage") {
      discountAmount = totalAmount * (coupon.value / 100)
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount
      }
    } else if (coupon.type === "fixed") {
      discountAmount = coupon.value
    }

    if (discountAmount > totalAmount) {
      discountAmount = totalAmount // Cannot discount more than total amount
    }

    return {
      success: true,
      message: "Coupon applied successfully!",
      discountAmount: discountAmount,
      couponId: coupon.id,
    }
  } catch (error) {
    console.error("Error applying coupon:", error)
    return { success: false, message: `Failed to apply coupon: ${(error as Error).message}` }
  }
}

/**
 * Increments the usedCount of a coupon after successful order.
 */
export async function incrementCouponUsage(couponId: string) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  try {
    const couponRef = doc(db, "coupons", couponId)
    const couponSnap = await getDoc(couponRef)

    if (couponSnap.exists()) {
      const currentUsedCount = couponSnap.data().usedCount || 0
      await updateDoc(couponRef, {
        usedCount: currentUsedCount + 1,
        updatedAt: new Date(),
      })
      return { success: true }
    }
    return { success: false, message: "Coupon not found." }
  } catch (error) {
    console.error("Error incrementing coupon usage:", error)
    return { success: false, message: `Failed to increment coupon usage: ${(error as Error).message}` }
  }
}