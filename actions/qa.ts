"use server"

import { adminDb as db, adminAuth } from "@/lib/firebase-admin"
import { FieldValue } from "firebase-admin/firestore"
import { cookies } from "next/headers"

// Helper to get current user from session
async function getCurrentUserFromSession() {
  // Check if adminAuth is properly initialized
  if (!adminAuth || !db) {
    console.warn("Firebase Admin not initialized")
    return null
  }

  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("session")?.value || cookieStore.get("__session")?.value
  
  if (!sessionCookie) {
    return null
  }

  try {
    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true)
    const userDoc = await db.collection("users").doc(decodedClaims.uid).get()
    if (userDoc.exists) {
      return { id: userDoc.id, ...userDoc.data() } as { 
        id: string; 
        firstName: string; 
        lastName: string; 
        role: string;
        email: string;
      }
    }
    return null
  } catch (error) {
    console.error("Error verifying session cookie or fetching user:", error)
    return null
  }
}

export async function submitQuestion(productId: string, formData: FormData) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  const user = await getCurrentUserFromSession()

  if (!user) {
    return { success: false, message: "You must be logged in to ask a question." }
  }

  const questionText = formData.get("question") as string

  if (!questionText || questionText.trim() === "") {
    return { success: false, message: "Question cannot be empty." }
  }

  try {
    const newQuestion = {
      productId,
      userId: user.id,
      userName: `${user.firstName} ${user.lastName}`.trim() || user.email,
      question: questionText.trim(),
      createdAt: FieldValue.serverTimestamp() as any,
    }

    await db.collection("products").doc(productId).collection("questions").add(newQuestion)

    return { success: true, message: "Your question has been submitted successfully!" }
  } catch (error) {
    console.error("Error submitting question:", error)
    return { success: false, message: "Failed to submit question. Please try again." }
  }
}

export async function submitAnswer(productId: string, questionId: string, formData: FormData) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, message: "Database not initialized" }
  }

  const user = await getCurrentUserFromSession()

  if (!user) {
    return { success: false, message: "You must be logged in to answer a question." }
  }

  const answerText = formData.get("answer") as string

  if (!answerText || answerText.trim() === "") {
    return { success: false, message: "Answer cannot be empty." }
  }

  try {
    const newAnswer = {
      questionId,
      userId: user.id,
      userName: `${user.firstName} ${user.lastName}`.trim() || user.email,
      answer: answerText.trim(),
      createdAt: FieldValue.serverTimestamp() as any,
      isOfficial: user.role === "admin",
    }

    await db
      .collection("products")
      .doc(productId)
      .collection("questions")
      .doc(questionId)
      .collection("answers")
      .add(newAnswer)

    return { success: true, message: "Your answer has been submitted successfully!" }
  } catch (error) {
    console.error("Error submitting answer:", error)
    return { success: false, message: "Failed to submit answer. Please try again." }
  }
}

export async function getQuestions(productId: string) {
  // Check if db is properly initialized
  if (!db) {
    return { success: false, questions: [] }
  }

  try {
    const questionsSnapshot = await db
      .collection("products")
      .doc(productId)
      .collection("questions")
      .orderBy("createdAt", "desc")
      .get()

    const questions = await Promise.all(
      questionsSnapshot.docs.map(async (doc) => {
        const questionData = doc.data()
        
        // Get answers for this question
        const answersSnapshot = await doc.ref.collection("answers").orderBy("createdAt", "asc").get()
        const answers = answersSnapshot.docs.map(answerDoc => ({
          id: answerDoc.id,
          ...answerDoc.data()
        }))

        return {
          id: doc.id,
          ...questionData,
          answers
        }
      })
    )

    return { success: true, questions }
  } catch (error) {
    console.error("Error getting questions:", error)
    return { success: false, questions: [] }
  }
}