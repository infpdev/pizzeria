import "./index.css"
import App from "./App.tsx"
import { createRoot } from "react-dom/client"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { BrowserRouter } from "react-router-dom"
import { LoadingSpinnerProvider } from "./context/loadingSpinner/LoadingSpinnerContextProvider.tsx"
import { CartProvider } from "./context/cartContext/CartContextProvider.tsx"

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <BrowserRouter>
      <LoadingSpinnerProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </LoadingSpinnerProvider>
    </BrowserRouter>
  </ThemeProvider>
)
