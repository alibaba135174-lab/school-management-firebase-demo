import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCi8h_j2Y-GiJfCkX6bvj1GumziRnfmLVs",
    authDomain: "fir-demo-fb123.firebaseapp.com",
    projectId: "firebase-demo-fb123",
    storageBucket: "firebase-demo-fb123.firebasestorage.app",
    messagingSenderId: "174989077004",
    appId: "1:174989077004:web:78ba25bb922d7bdd7f5c29"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
