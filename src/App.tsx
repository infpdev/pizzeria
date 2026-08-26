import { Routes, Route, useLocation, useNavigate } from "react-router-dom"
import { Home, OrderPizza, BuildPizza, Cart } from "@/pages"
import NavBar from "./components/Navbar"
import { useCallback, useEffect, useState } from "react"
import LoadingSpinner from "./components/ui/spinner"
import type { Pizza } from "./types/pizza"
import { getPizzas } from "./services/pizzaService"
import { preloadImages } from "./utils/preloadImages"
import { useLoadingSpinner } from "./context/loadingSpinner/useLoadingSpinner"

export type page = "" | "order" | "build" | "cart"

const PAGE_FOR_PATH: Record<string, page> = {
  "/order": "order",
  "/build": "build",
  "/cart": "cart",
}

function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [buildSelection, setBuildSelection] = useState<Pizza | null>(null)
  const [pageTitle, setPageTitle] = useState("")
  const [pageSubText, setPageSubText] = useState("")

  const location = useLocation()
  const page: page = PAGE_FOR_PATH[location.pathname] ?? ""
  const navigate = useNavigate()
  const { showLoader, showSpinnerForFetch, showSpinner, delay } =
    useLoadingSpinner()

  useEffect(() => {
    const fetchPizzas = async () => {
      const finishSpinner = showSpinnerForFetch()

      try {
        const data = await getPizzas()

        await preloadImages(data.map((pizza) => pizza.image))

        setPizzas(data)
      } catch (error) {
        console.error("Error fetching pizzas:", error)
      } finally {
        finishSpinner()
      }
    }

    fetchPizzas()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleBuildSelection = useCallback((pizza: Pizza | null) => {
    setBuildSelection(pizza)
  }, [])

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
