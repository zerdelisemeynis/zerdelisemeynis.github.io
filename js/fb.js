// Firebase SDK (one place, so the version is easy to change)
export {initializeApp,deleteApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
export {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export {getFirestore,doc,getDoc,getDocs,setDoc,updateDoc,deleteDoc,collection,query,where,serverTimestamp,onSnapshot,increment,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig={
  apiKey:"AIzaSyCHf8woUnmHzE-fzi2A62Xm2So8bl_VgCQ",
  authDomain:"zerdeli-nis.firebaseapp.com",
  projectId:"zerdeli-nis",
  storageBucket:"zerdeli-nis.firebasestorage.app",
  messagingSenderId:"249634936115",
  appId:"1:249634936115:web:8ff4664cc4e766aee41a46"
};
