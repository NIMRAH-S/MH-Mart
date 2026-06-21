// // firebase-config.ts
// // Import Firebase modules
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// // Your Firebase configuration
// // const firebaseConfig = {
// //   apiKey: "AIzaSyC4qn-2cIMuhTs4feHz6TkfuLyKnIgTJaA",
// //   authDomain: "mh-mart-backend.firebaseapp.com",
// //   projectId: "mh-mart-backend",
// //   storageBucket: "mh-mart-backend.appspot.com",
// //   messagingSenderId: "549700116366",
// //   appId: "1:549700116366:web:b702915e8e03f0fc1e4edf",
// // };
// const firebaseConfig = {
//   apiKey: "AIzaSyC4qn-2cIMuhTs4feHz6TkfuLyKnIgTJaA",
//   authDomain: "mh-mart-backend.firebaseapp.com",
//   projectId: "mh-mart-backend",
//   storageBucket: "mh-mart-backend.firebasestorage.app",
//   messagingSenderId: "549700116366",
//   appId: "1:549700116366:web:b702915e8e03f0fc1e4edf",
//   measurementId: "G-WP90ESK4JB"
// };
// // Initialize Firebase app
// const app = initializeApp(firebaseConfig);

// // Initialize Firestore database
// export const db = getFirestore(app);



// // firebase-config.ts
// // Import Firebase modules
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// // Your Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyC4qn-2cIMuhTs4feHz6TkfuLyKnIgTJaA",
//   authDomain: "mh-mart-backend.firebaseapp.com",
//   projectId: "mh-mart-backend",
//   storageBucket: "mh-mart-backend.firebasestorage.app",
//   messagingSenderId: "549700116366",
//   appId: "1:549700116366:web:b702915e8e03f0fc1e4edf",
//   measurementId: "G-WP90ESK4JB"
// };

// // Initialize Firebase app
// const app = initializeApp(firebaseConfig);

// // Initialize Firestore database
// export const db = getFirestore(app);

// // Initialize Auth
// export const auth = getAuth(app);
// export const googleProvider = new GoogleAuthProvider();




// firebase-config.ts
// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4qn-2cIMuhTs4feHz6TkfuLyKnIgTJaA",
  authDomain: "mh-mart-backend.firebaseapp.com",
  projectId: "mh-mart-backend",
  storageBucket: "mh-mart-backend.firebasestorage.app",
  messagingSenderId: "549700116366",
  appId: "1:549700116366:web:b702915e8e03f0fc1e4edf",
  measurementId: "G-WP90ESK4JB"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();