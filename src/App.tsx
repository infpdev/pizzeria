import { Routes, Route, useLocation, useNavigate } from "react-router-dom"
import { Home, OrderPizza, BuildPizza, Cart } from "@/pages"
import NavBar from "./components/Navbar"
import { useCallback, useEffect, useState } from "react"
import LoadingSpinner from "./components/ui/spinner"
import { useLoadingSpinner } from "@/context/LoadingSpinnerContext"
import type { Pizza } from "./types/pizza"
import { getPizzas } from "./services/pizzaService"

export type page = "" | "order" | "build" | "cart"

const PAGE_FOR_PATH: Record<string, page> = {
  "/order": "order",
  "/build": "build",
  "/cart": "cart",
}

function App() {
  const location = useLocation()

  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [buildSelection, setBuildSelection] = useState<Pizza | null>(null)
  const [pageTitle, setPageTitle] = useState("")
  const [pageSubText, setPageSubText] = useState("")

  const handleBuildSelection = useCallback((pizza: Pizza | null) => {
    setBuildSelection(pizza)
  }, [])

  const page: page = PAGE_FOR_PATH[location.pathname] ?? ""

  const { showLoader, showSpinnerFor, showSpinner, delay } = useLoadingSpinner()

  useEffect(() => {
    // Show the spinner for 2 seconds when the page changes
    showSpinnerFor()

    const fetchPizzas = async () => {
      try {
        const data = await getPizzas()
        setPizzas(data)
      } catch (error) {
        console.error("Error fetching pizzas:", error)
      }
    }

    fetchPizzas()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const navigate = useNavigate()

  const setPageWithDelay = useCallback(
    (newPage: page) => {
      showSpinner()

      setTimeout(() => {
        navigate(`/${newPage}`)
      }, delay)
    },
    [showSpinner, delay, navigate]
  )

  return (
    <LoadingSpinner showLoader={showLoader}>
      <NavBar
        page={page}
        setPage={setPageWithDelay}
        title={pageTitle}
        subText={pageSubText}
      />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                setPage={setPageWithDelay}
                pizzas={pizzas}
                setBuildSelection={handleBuildSelection}
              />
            }
          />
          <Route
            path="/order"
            element={
              <OrderPizza
                pizzas={pizzas}
                setTitle={setPageTitle}
                setSubText={setPageSubText}
              />
            }
          />
          <Route
            path="/build"
            element={
              <BuildPizza
                pizzas={pizzas}
                buildSelection={buildSelection}
                setTitle={setPageTitle}
                setSubText={setPageSubText}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                setPage={setPageWithDelay}
                pizzas={pizzas}
                setTitle={setPageTitle}
                setSubText={setPageSubText}
              />
            }
          />
        </Routes>
      </main>
    </LoadingSpinner>
  )
}

export default App
