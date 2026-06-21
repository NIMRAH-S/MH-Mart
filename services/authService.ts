// // services/authService.ts
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   sendEmailVerification,
//   signOut,
//   onAuthStateChanged,
//   User,
// } from "firebase/auth";
// import {
//   doc,
//   setDoc,
//   getDoc,
//   serverTimestamp,
// } from "firebase/firestore";
// import { auth, db, googleProvider } from "../firebase-config";
// import { UserProfile } from "../types";

// const usersCollection = "users";

// // ---------- Helpers ----------

// // Converts Firebase's cryptic error codes into friendly messages
// const friendlyAuthError = (error: any): string => {
//   const code = error?.code || "";
//   switch (code) {
//     case "auth/invalid-email":
//     case "auth/user-not-found":
//     case "auth/wrong-password":
//     case "auth/invalid-credential":
//       return "Wrong email or password.";
//     case "auth/email-already-in-use":
//       return "An account already exists with this email. Try signing in instead.";
//     case "auth/weak-password":
//       return "Password should be at least 6 characters.";
//     case "auth/too-many-requests":
//       return "Too many attempts. Please wait a moment and try again.";
//     case "auth/popup-closed-by-user":
//       return "Google sign-in was cancelled.";
//     default:
//       return error?.message || "Something went wrong. Please try again.";
//   }
// };

// // Creates the Firestore profile doc for a user if it doesn't already exist
// const ensureUserProfile = async (
//   user: User,
//   nameOverride?: string
// ): Promise<UserProfile> => {
//   const userRef = doc(db, usersCollection, user.uid);
//   const snap = await getDoc(userRef);

//   if (snap.exists()) {
//     const data = snap.data();
//     return {
//       uid: user.uid,
//       name: data.name ?? user.displayName ?? "",
//       email: data.email ?? user.email ?? "",
//       isAdmin: data.isAdmin ?? false,
//       emailVerified: user.emailVerified,
//     };
//   }

//   const profile: UserProfile = {
//     uid: user.uid,
//     name: nameOverride ?? user.displayName ?? "",
//     email: user.email ?? "",
//     isAdmin: false, // new accounts are never admin by default
//     emailVerified: user.emailVerified,
//   };

//   await setDoc(userRef, {
//     name: profile.name,
//     email: profile.email,
//     isAdmin: false,
//     createdAt: serverTimestamp(),
//   });

//   return profile;
// };

// export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
//   const userRef = doc(db, usersCollection, uid);
//   const snap = await getDoc(userRef);
//   if (!snap.exists()) return null;
//   const data = snap.data();
//   return {
//     uid,
//     name: data.name ?? "",
//     email: data.email ?? "",
//     isAdmin: data.isAdmin ?? false,
//     emailVerified: auth.currentUser?.emailVerified ?? false,
//   };
// };

// // ---------- Sign up ----------

// export const signUp = async (
//   name: string,
//   email: string,
//   password: string
// ): Promise<{ success: boolean; error?: string }> => {
//   try {
//     const cred = await createUserWithEmailAndPassword(auth, email, password);

//     // Create the Firestore profile right away
//     await setDoc(doc(db, usersCollection, cred.user.uid), {
//       name,
//       email,
//       isAdmin: false,
//       createdAt: serverTimestamp(),
//     });

//     // Fire off the verification email
//     await sendEmailVerification(cred.user);

//     // Sign the user out until they verify, so they re-enter credentials to log in
//     await signOut(auth);

//     return { success: true };
//   } catch (error: any) {
//     return { success: false, error: friendlyAuthError(error) };
//   }
// };

// // ---------- Sign in ----------

// export const signIn = async (
//   email: string,
//   password: string
// ): Promise<{ success: boolean; profile?: UserProfile; error?: string }> => {
//   try {
//     const cred = await signInWithEmailAndPassword(auth, email, password);
//     const profile = await ensureUserProfile(cred.user);
//     return { success: true, profile };
//   } catch (error: any) {
//     return { success: false, error: friendlyAuthError(error) };
//   }
// };

// // ---------- Google sign-in ----------

// export const signInWithGoogle = async (): Promise<{
//   success: boolean;
//   profile?: UserProfile;
//   error?: string;
// }> => {
//   try {
//     const cred = await signInWithPopup(auth, googleProvider);
//     const profile = await ensureUserProfile(cred.user);
//     return { success: true, profile };
//   } catch (error: any) {
//     return { success: false, error: friendlyAuthError(error) };
//   }
// };

// // ---------- Resend verification ----------

// export const resendVerificationEmail = async (): Promise<{ success: boolean; error?: string }> => {
//   try {
//     if (!auth.currentUser) {
//       return { success: false, error: "No user is currently signed in." };
//     }
//     await sendEmailVerification(auth.currentUser);
//     return { success: true };
//   } catch (error: any) {
//     return { success: false, error: friendlyAuthError(error) };
//   }
// };

// // ---------- Logout ----------

// export const logOut = async (): Promise<void> => {
//   await signOut(auth);
// };

// // ---------- Auth state listener ----------

// export const subscribeToAuthChanges = (
//   callback: (profile: UserProfile | null) => void
// ) => {
//   return onAuthStateChanged(auth, async (user) => {
//     if (!user) {
//       callback(null);
//       return;
//     }
//     const profile = await ensureUserProfile(user);
//     callback(profile);
//   });
// };



// services/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase-config";
import { UserProfile } from "../types";

const usersCollection = "users";

// ---------- Helpers ----------

// Converts Firebase's cryptic error codes into friendly messages
const friendlyAuthError = (error: any): string => {
  const code = error?.code || "";
  switch (code) {
    case "auth/invalid-email":
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Wrong email or password.";
    case "auth/email-already-in-use":
      return "An account already exists with this email. Try signing in instead.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    default:
      return error?.message || "Something went wrong. Please try again.";
  }
};

// Creates the Firestore profile doc for a user if it doesn't already exist
const ensureUserProfile = async (
  user: User,
  nameOverride?: string
): Promise<UserProfile> => {
  const userRef = doc(db, usersCollection, user.uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    const data = snap.data();
    return {
      uid: user.uid,
      name: data.name ?? user.displayName ?? "",
      email: data.email ?? user.email ?? "",
      isAdmin: data.isAdmin ?? false,
      emailVerified: user.emailVerified,
    };
  }

  const profile: UserProfile = {
    uid: user.uid,
    name: nameOverride ?? user.displayName ?? "",
    email: user.email ?? "",
    isAdmin: false, // new accounts are never admin by default
    emailVerified: user.emailVerified,
  };

  await setDoc(userRef, {
    name: profile.name,
    email: profile.email,
    isAdmin: false,
    createdAt: serverTimestamp(),
  });

  return profile;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, usersCollection, uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    uid,
    name: data.name ?? "",
    email: data.email ?? "",
    isAdmin: data.isAdmin ?? false,
    emailVerified: auth.currentUser?.emailVerified ?? false,
  };
};

// ---------- Sign up ----------

export const signUp = async (
  name: string,
  email: string,
  password: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    // Create the Firestore profile right away
    await setDoc(doc(db, usersCollection, cred.user.uid), {
      name,
      email,
      isAdmin: false,
      createdAt: serverTimestamp(),
    });

    // Fire off the verification email
    await sendEmailVerification(cred.user);

    // Sign the user out until they verify, so they re-enter credentials to log in
    await signOut(auth);

    return { success: true };
  } catch (error: any) {
    return { success: false, error: friendlyAuthError(error) };
  }
};

// ---------- Sign in ----------

export const signIn = async (
  email: string,
  password: string
): Promise<{ success: boolean; profile?: UserProfile; error?: string }> => {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const profile = await ensureUserProfile(cred.user);
    return { success: true, profile };
  } catch (error: any) {
    return { success: false, error: friendlyAuthError(error) };
  }
};

// ---------- Google sign-in ----------

export const signInWithGoogle = async (): Promise<{
  success: boolean;
  profile?: UserProfile;
  error?: string;
}> => {
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    const profile = await ensureUserProfile(cred.user);
    return { success: true, profile };
  } catch (error: any) {
    return { success: false, error: friendlyAuthError(error) };
  }
};

// ---------- Resend verification ----------

export const resendVerificationEmail = async (): Promise<{ success: boolean; error?: string }> => {
  try {
    if (!auth.currentUser) {
      return { success: false, error: "No user is currently signed in." };
    }
    await sendEmailVerification(auth.currentUser);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: friendlyAuthError(error) };
  }
};

// ---------- Logout ----------

export const logOut = async (): Promise<void> => {
  await signOut(auth);
};

// ---------- Auth state listener ----------

export const subscribeToAuthChanges = (
  callback: (profile: UserProfile | null) => void
) => {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback(null);
      return;
    }
    const profile = await ensureUserProfile(user);
    callback(profile);
  });
};