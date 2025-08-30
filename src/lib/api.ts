
"use client";

import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  deleteDoc,
  addDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { getAuth } from 'firebase/auth';

// Simulate network delay
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function getCurrentUserId() {
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) throw new Error('User not authenticated');
  return user.uid;
}

export type Project = {
  id: string;
  title: string;
  genre: string;
  lastEdited: string;
  imageUrl: string;
  'data-ai-hint': string;
};


export async function getProjects(): Promise<Project[]> {
  await sleep(500);
  if (!db) {
    console.warn("Firestore is not initialized.");
    return [];
  }
  const userId = getCurrentUserId();
  const projectsCol = collection(db, 'projects');
  const q = query(projectsCol, where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  const projects = querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title,
      genre: data.genre,
      lastEdited: (data.lastEdited as Timestamp).toDate().toLocaleDateString(),
      imageUrl: data.imageUrl,
      'data-ai-hint': data['data-ai-hint'] || '',
    };
  });
  return projects as Project[];
}

export async function getProject(id: string): Promise<Project | undefined> {
  await sleep(500);
   if (!db) return undefined;
  const userId = getCurrentUserId();
  const projectRef = doc(db, 'projects', id);
  const projectSnap = await getDoc(projectRef);

  if (!projectSnap.exists() || projectSnap.data().userId !== userId) {
    return undefined;
  }

  const data = projectSnap.data();
  return {
    id: projectSnap.id,
    title: data.title,
    genre: data.genre,
    lastEdited: (data.lastEdited as Timestamp).toDate().toLocaleDateString(),
    imageUrl: data.imageUrl,
    'data-ai-hint': data['data-ai-hint'] || '',
  } as Project;
}

export async function addProject(file: File): Promise<{ id: string }> {
    if (!db) {
        throw new Error("Firestore not configured");
    }
    const userId = getCurrentUserId();
    
    // In a real app, you would upload the file to Firebase Storage and get a URL.
    // For now, we'll use a placeholder image.
    const randomImageId = Math.floor(Math.random() * 100) + 1;
    const imageUrl = `https://picsum.photos/600/800?random=${randomImageId}`;

    const newProject = {
        userId: userId,
        title: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
        genre: 'Untitled',
        lastEdited: Timestamp.now(),
        imageUrl: imageUrl,
        'data-ai-hint': 'book cover'
    };

    const docRef = await addDoc(collection(db, 'projects'), newProject);
    return { id: docRef.id };
}


export async function deleteProject(id: string): Promise<{ success: boolean }> {
  if (!db) throw new Error("Firestore not configured");
  const userId = getCurrentUserId();
  const projectRef = doc(db, 'projects', id);
  const projectSnap = await getDoc(projectRef);

  if (!projectSnap.exists() || projectSnap.data().userId !== userId) {
    throw new Error("Project not found or you don't have permission to delete it.");
  }
  
  await deleteDoc(projectRef);

  // Also remove from any user's savedCovers list
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('savedCovers', 'array-contains', id));
  const querySnapshot = await getDocs(q);
  const batch = [];
  querySnapshot.forEach((userDoc) => {
    batch.push(updateDoc(userDoc.ref, {
      savedCovers: arrayRemove(id)
    }));
  });
  await Promise.all(batch);

  return { success: true };
}

export async function getSavedCovers(): Promise<Project[]> {
    await sleep(500);
    if (!db) return [];
    
    const userId = getCurrentUserId();
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists() || !userSnap.data().savedCovers?.length) {
        return [];
    }

    const savedCoverIds: string[] = userSnap.data().savedCovers;

    const projects: Project[] = [];
    for (const id of savedCoverIds) {
        const project = await getProject(id);
        if (project) {
            projects.push({ ...project, id: `saved-${project.id}`});
        }
    }
    return projects;
}

export async function saveCover(projectId: string): Promise<{ success: boolean }> {
    if (!db) throw new Error("Firestore not configured");
    const userId = getCurrentUserId();
    const userRef = doc(db, 'users', userId);
    
    await updateDoc(userRef, {
        savedCovers: arrayUnion(projectId)
    });

    return { success: true };
}

export async function unsaveCover(projectId: string): Promise<{ success: boolean }> {
    if (!db) throw new Error("Firestore not configured");
    const userId = getCurrentUserId();
    const userRef = doc(db, 'users', userId);

    await updateDoc(userRef, {
        savedCovers: arrayRemove(projectId)
    });

    return { success: true };
}
