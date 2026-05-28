import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBSClH1Q6wIoFHSBpxKbSLu-cRWbFf6lss",
  authDomain: "olx-clone-906b3.firebaseapp.com",
  projectId: "olx-clone-906b3",
  storageBucket: "olx-clone-906b3.appspot.com",
  messagingSenderId: "744195754507",
  appId: "1:744195754507:web:6ede4d3b19176922c7950e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);