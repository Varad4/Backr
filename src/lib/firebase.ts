import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDL69WZzC2h8FSIMkhVLbmjEoDiLdJaGvs",
  authDomain: "backr-a074b.firebaseapp.com",
  projectId: "backr-a074b",
  storageBucket: "backr-a074b.appspot.com",
  messagingSenderId: "8514568866",
  appId: "1:8514568866:web:b219b2725958fbf5c94dfb",
  measurementId: "G-KJ0F75K3NR"
};

// Initialize Firebase app (singleton pattern)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase Auth
const auth = getAuth(app);

// Initialize Analytics only in the browser
let analytics: ReturnType<typeof getAnalytics> | undefined = undefined;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) analytics = getAnalytics(app);
  });
}

export { app, auth, analytics }; 