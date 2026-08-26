import { useState, type ReactNode } from "react"
import { LoadingSpinnerContext } from "./LoadingSpinnerContext"

export function LoadingSpinnerProvider({ children }: { children: ReactNode }) {
  const [showLoader, setShowLoader] = useState(true)
  const [initialLoad, setInitialLoad] = useState(true)

  const delay = 500

  const showSpinner = () => {
    setShowLoader(true)
  }

  const hideSpinner = () => {
    const initialLoadSpinner = () => {
      setInitialLoad(false)
      setTimeout(() => {
        setShowLoader(false)
      }, delay)
    }
    if (initialLoad) initialLoadSpinner()
    else setShowLoader(false)
  }

  const showSpinnerForFetch = () => {
    setShowLoader(true)

    const startTime = Date.now()

    return () => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, delay - elapsed)

      setTimeout(() => {
        setShowLoader(false)
      }, remaining)
    }
  }

  const showSpinnerFor = (time = delay) => {
    setShowLoader(true)

    setTimeout(() => {
      setShowLoader(false)
    }, time)
  }

  const showTransitionSpinner = () => {
    setShowLoader(true)

    setTimeout(() => {
      setShowLoader(false)
    }, 250)
  }

  return (
    <LoadingSpinnerContext.Provider
      value={{
        showLoader,
        showSpinner,
        hideSpinner,
        showSpinnerForFetch,
        showSpinnerFor,
        showTransitionSpinner,
        delay,
      }}
    >
      {children}
    </LoadingSpinnerContext.Provider>
  )
}
