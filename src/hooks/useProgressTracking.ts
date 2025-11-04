"use client";

import { useEffect, useState } from "react";

export interface TutorialProgress {
  tutorialId: string;
  completed: boolean;
  completedAt?: Date;
  watchTime?: number; // en segundos
}

export interface RolProgress {
  rol: string;
  tutorialsCompleted: string[];
  totalTutorials: number;
  percentComplete: number;
  lastUpdated: Date;
}

const STORAGE_KEY = "easyorder_training_progress";

export function useProgressTracking() {
  const [progress, setProgress] = useState<Record<string, TutorialProgress>>(
    {}
  );
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar progreso desde localStorage al montar
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setProgress(parsed);
        }
      } catch (error) {
        console.error("Error loading progress from localStorage:", error);
      } finally {
        setIsLoaded(true);
      }
    }
  }, []);

  // Guardar progreso en localStorage cuando cambie
  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error("Error saving progress to localStorage:", error);
      }
    }
  }, [progress, isLoaded]);

  const markAsCompleted = (tutorialId: string) => {
    setProgress((prev) => ({
      ...prev,
      [tutorialId]: {
        tutorialId,
        completed: true,
        completedAt: new Date(),
      },
    }));
  };

  const markAsIncomplete = (tutorialId: string) => {
    setProgress((prev) => {
      const newProgress = { ...prev };
      if (newProgress[tutorialId]) {
        newProgress[tutorialId] = {
          ...newProgress[tutorialId],
          completed: false,
        };
      }
      return newProgress;
    });
  };

  const isTutorialCompleted = (tutorialId: string): boolean => {
    return progress[tutorialId]?.completed || false;
  };

  const getCompletedTutorials = (): string[] => {
    return Object.values(progress)
      .filter((p) => p.completed)
      .map((p) => p.tutorialId);
  };

  const getProgressForTutorials = (tutorialIds: string[]): number => {
    if (tutorialIds.length === 0) return 0;
    const completed = tutorialIds.filter((id) =>
      isTutorialCompleted(id)
    ).length;
    return Math.round((completed / tutorialIds.length) * 100);
  };

  const resetProgress = () => {
    setProgress({});
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const getTotalProgress = (allTutorialIds: string[]): number => {
    return getProgressForTutorials(allTutorialIds);
  };

  return {
    isLoaded,
    progress,
    markAsCompleted,
    markAsIncomplete,
    isTutorialCompleted,
    getCompletedTutorials,
    getProgressForTutorials,
    resetProgress,
    getTotalProgress,
  };
}
