import { createContext, useContext, useState, type ReactNode } from "react"

interface LoadingSpinnerContextType {
  showLoader: boolean
  showSpinner: () => void
  hideSpinner: () => void
  showSpinnerFor: (time?: number) => void
  showTransitionSpinner: () => void
  delay: number
}

const LoadingSpinnerContext = createContext<LoadingSpinnerContextType | null>(
  null
)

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
        showSpinnerFor,
        showTransitionSpinner,
        delay,
      }}
    >
      {children}
    </LoadingSpinnerContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLoadingSpinner() {
  const context = useContext(LoadingSpinnerContext)

  if (!context) {
    throw new Error(
      "useLoadingSpinner must be used inside LoadingSpinnerProvider"
    )
  }

  return context
}
