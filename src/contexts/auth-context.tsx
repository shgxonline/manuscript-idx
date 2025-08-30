
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  User,
  Auth,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigValid } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signUpWithEmail: (email: string, password: string) => Promise<any>;
  signInWithEmail: (email: string, password: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  logout: () => Promise<any>;
  resetPassword: (email: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  signUpWithEmail: async () => {},
  signInWithEmail: async () => {},
  signInWithGoogle: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
}

const createUserDocument = async (user: User) => {
    if (!db) return;
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        const { email, displayName, photoURL } = user;
        try {
            await setDoc(userRef, {
                displayName,
                email,
                photoURL,
                createdAt: new Date(),
                savedCovers: []
            });
        } catch (error) {
            console.error("Error creating user document:", error);
        }
    }
}


export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const safeAuth = auth as Auth;

  async function signUpWithEmail(email: string, password: string) {
    if (!safeAuth) throw new Error("Firebase not configured");
    const userCredential = await createUserWithEmailAndPassword(safeAuth, email, password);
    await createUserDocument(userCredential.user);
    return userCredential;
  }

  async function signInWithEmail(email: string, password: string) {
    if (!safeAuth) throw new Error("Firebase not configured");
    return signInWithEmailAndPassword(safeAuth, email, password);
  }

  async function signInWithGoogle() {
    if (!safeAuth) throw new Error("Firebase not configured");
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(safeAuth, provider);
    await createUserDocument(userCredential.user);
    return userCredential;
  }

  async function logout() {
    if (!safeAuth) throw new Error("Firebase not configured");
    await signOut(safeAuth);
    router.push('/login');
  }

  async function resetPassword(email: string) {
    if (!safeAuth) throw new Error("Firebase not configured");
    return sendPasswordResetEmail(safeAuth, email);
  }

  useEffect(() => {
    if (!isFirebaseConfigValid) {
        console.warn("Firebase config is missing or invalid. Authentication is disabled.");
        setLoading(false);
        return;
    }
    const unsubscribe = onAuthStateChanged(safeAuth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, [safeAuth]);

  const value: AuthContextType = {
    currentUser,
    loading,
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
