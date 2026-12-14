// establishing filebase connectivity
const firebaseConfig = {
  apiKey: "AIzaSyBvBh7zN4HpaGca1jZc57gV36F36KBIP8w",
  authDomain: "a-little-light.firebaseapp.com",
  projectId: "a-little-light",
  storageBucket: "a-little-light.firebasestorage.app",
  messagingSenderId: "341596148734",
  appId: "1:341596148734:web:07388f324eebc17252a6af",
  measurementId: "G-CJHRY8RF5K"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
