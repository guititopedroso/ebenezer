import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, storage } from './firebase';
import {
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider('apple.com');

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null); // Para guardar dados extras do Firestore (ex: role, nome)
  const [loading, setLoading] = useState(true);

  // Registo
  const signup = async (email, password, name, phone) => {
    console.log("Firebase: createUserWithEmailAndPassword starting...");
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log("Firebase: User created, UID:", user.uid);

    // Criar perfil no Firestore
    console.log("Firestore: Creating user profile...");
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      name,
      email,
      phone,
      role: 'client', // Por defeito é cliente
      points: 0,
      createdAt: new Date().toISOString()
    });
    console.log("Firestore: Profile created!");

    return user;
  };

  // Login
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Google Login
  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Verificar/Criar perfil no Firestore
    const docRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      await setDoc(docRef, {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        phone: '',
        role: 'client',
        points: 0,
        createdAt: new Date().toISOString()
      });
    }
  };

  // Apple Login
  const loginWithApple = async () => {
    const result = await signInWithPopup(auth, appleProvider);
    const user = result.user;

    const docRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      await setDoc(docRef, {
        uid: user.uid,
        name: user.displayName || 'Utilizador Apple',
        email: user.email,
        phone: '',
        role: 'client',
        points: 0,
        createdAt: new Date().toISOString()
      });
    }
  };

  // Reset Password
  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // Logout
  const logout = () => {
    return firebaseSignOut(auth);
  };

  // Monitorar estado da autenticação
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          setCurrentUser(user);
          // Buscar dados extras (nome, role, etc)
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            setUserData(null);
          }
        } else {
          setCurrentUser(null);
          setUserData(null);
        }
      } catch (error) {
        console.error("Erro na monitorização de auth:", error);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    login,
    signup,
    loginWithGoogle,
    loginWithApple,
    resetPassword,
    logout,
    loading,
    isAdmin: userData?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
