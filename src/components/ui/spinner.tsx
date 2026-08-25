import { type ReactNode } from "react"
import Spinner from "@/assets/spinner.gif"

interface LoadingSpinnerProps {
  showLoader: boolean
  children: ReactNode
}

function LoadingSpinner({ showLoader, children }: LoadingSpinnerProps) {
  return (
    <div className="relative h-dvh w-full">
      {/* Loading spinner */}
      <div
        className={`lobster-two-bold absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center bg-background text-2xl text-muted-foreground italic! transition-opacity duration-300 ${
          showLoader ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span>getting the dough ready</span>

        <img
          src={Spinner}
          alt="Loading Spinner"
          className="h-60 w-60 rounded-full shadow-md"
        />
      </div>

      {/* Content */}
      <div
        className={`flex h-full w-full flex-col transition-opacity duration-500 ${
          showLoader ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export default LoadingSpinner
