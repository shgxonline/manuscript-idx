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
import { auth, isFirebaseConfigValid } from "@/lib/firebase";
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

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const safeAuth = auth as Auth;

  async function signUpWithEmail(email: string, password: string) {
    if (!safeAuth) throw new Error("Firebase not configured");
    return createUserWithEmailAndPassword(safeAuth, email, password);
  }

  async function signInWithEmail(email: string, password: string) {
    if (!safeAuth) throw new Error("Firebase not configured");
    return signInWithEmailAndPassword(safeAuth, email, password);
  }

  async function signInWithGoogle() {
    if (!safeAuth) throw new Error("Firebase not configured");
    const provider = new GoogleAuthProvider();
    return signInWithPopup(safeAuth, provider);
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
