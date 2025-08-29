"use client";

import { projects as placeholderProjects } from "./placeholder-data";

// Simulate a database
let projects = [...placeholderProjects];

// Simulate network delay
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProjects() {
  await sleep(500);
  return projects;
}

export async function getProject(id: string) {
  await sleep(500);
  return projects.find((p) => p.id === id);
}

export async function deleteProject(id: string) {
  await sleep(500);
  const initialLength = projects.length;
  projects = projects.filter((p) => p.id !== id);
  if (projects.length === initialLength) {
    throw new Error("Project not found.");
  }
  return { success: true };
}

// In a real app, you would fetch saved covers from a user-specific collection
export async function getSavedCovers() {
  await sleep(500);
  // For now, let's just return the first 3 projects as "saved"
  return projects.slice(0, 3).map((p) => ({ ...p, id: `saved-${p.id}` }));
}
