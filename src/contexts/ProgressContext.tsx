'use client'

import { useProgressTracking } from '@/hooks/useProgressTracking'
import { createContext, ReactNode, useContext } from 'react'

interface ProgressContextType {
  isLoaded: boolean
  markAsCompleted: (tutorialId: string) => void
  markAsIncomplete: (tutorialId: string) => void
  isTutorialCompleted: (tutorialId: string) => boolean
  getCompletedTutorials: () => string[]
  getProgressForTutorials: (tutorialIds: string[]) => number
  resetProgress: () => void
  getTotalProgress: (allTutorialIds: string[]) => number
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const progressTracking = useProgressTracking()

  return (
    <ProgressContext.Provider value={progressTracking}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider')
  }
  return context
}

