import { initializeApp } from "firebase/app";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCJ3m1We3vMgr-DtfPgNcJQiS1Q-lXBYEY",
  authDomain: "netflix-clone-564e3.firebaseapp.com",
  projectId: "netflix-clone-564e3",
  storageBucket: "netflix-clone-564e3.appspot.com",
  messagingSenderId: "269273279906",
  appId: "1:269273279906:web:557346a09d83b07c74d6fb",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 

// ================= SIGNUP =================
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    const user = res.user;

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      email,
      authProvider: "local",
    });

    return user;

  } catch (error) {
    console.log(error);
    throw error;
  }
};

// ================= LOGIN =================
const login = async (email, password) => {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// ================= LOGOUT =================
const logout = () => {
  signOut(auth);
};

export { signup, login, logout };