import { useContext } from "react"
import { LoadingSpinnerContext } from "./LoadingSpinnerContext"

export function useLoadingSpinner() {
  const context = useContext(LoadingSpinnerContext)

  if (!context) {
    throw new Error(
      "useLoadingSpinner must be used inside LoadingSpinnerProvider"
    )
  }

  return context
}
