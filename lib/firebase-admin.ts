import { initializeApp, getApps, cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import { getAuth } from "firebase-admin/auth"

// Initialize Firebase Admin if not already initialized
export const initFirebaseAdmin = () => {
  if (!getApps().length) {
    // Check if we're in a server environment and have the required env vars
    const projectId = process.env.FIREBASE_PROJECT_ID
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n")

    // Only initialize if we have the required credentials
    if (projectId && clientEmail && privateKey) {
      try {
        initializeApp({
          credential: cert({
            projectId,
            clientEmail,
            privateKey,
          }),
        })
      } catch (error) {
        console.error("Failed to initialize Firebase Admin:", error)
        // Don't throw error to prevent build failures
      }
    } else {
      console.warn("Firebase Admin credentials not found. Skipping initialization.")
      // Initialize without credentials for development or when env vars are missing
      try {
        initializeApp()
      } catch (error) {
        console.error("Failed to initialize Firebase Admin without credentials:", error)
      }
    }
  }
}

// Initialize Firebase Admin
initFirebaseAdmin()

// Export both the original names and aliases for backward compatibility
export const adminDb = getFirestore()
export const adminAuth = getAuth()

// Export with commonly expected names
export const db = adminDb
export const auth = adminAuth

export default { db, adminDb, auth, adminAuth, initFirebaseAdmin }