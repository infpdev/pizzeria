import { createContext } from "react"

export interface LoadingSpinnerContextType {
  showLoader: boolean
  showSpinner: () => void
  hideSpinner: () => void
  showSpinnerFor: (time?: number) => void
  showTransitionSpinner: () => void
  showSpinnerForFetch: () => () => void
  delay: number
}

export const LoadingSpinnerContext =
  createContext<LoadingSpinnerContextType | null>(null)
