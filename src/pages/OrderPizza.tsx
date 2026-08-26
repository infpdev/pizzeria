import { useLoadingSpinner } from "@/context/loadingSpinner/useLoadingSpinner"
import { useCart } from "@/context/cartContext/useCart"
import type { Pizza } from "@/types/pizza"
import PizzaCard from "@/components/PizzaCard"
import { useEffect, useState } from "react"

interface OrderPizzaProps {
  pizzas: Pizza[]
  setTitle: (title: string) => void
  setSubText: (subText: string) => void
}

function OrderPizza({ pizzas, setTitle, setSubText }: OrderPizzaProps) {
  const [initialLoad, setInitialLoad] = useState(true)
  const { showSpinner, hideSpinner } = useLoadingSpinner()
  const { cart, loading } = useCart()
  const totalItems =
    cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0

  useEffect(() => {
    setTitle("Order Pizza")
  }, [setTitle])

  useEffect(() => {
    setSubText(
      `${totalItems} ${totalItems === 1 ? "item" : "items"} in your cart`
    )
  }, [setSubText, totalItems])

  useEffect(() => {
    const initialLoadFunc = () => {
      if (loading) {
        showSpinner()
      } else {
        setInitialLoad(false)
        hideSpinner()
      }
    }
    if (initialLoad) initialLoadFunc()
  }, [loading, showSpinner, hideSpinner, initialLoad])

  return (
    <>
      <div className="flex min-h-full flex-col items-center p-5 pt-8">
        <div className="mt-8 grid w-full max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza._id} pizza={pizza} forOrderPage />
          ))}
        </div>
      </div>
    </>
  )
}

export default OrderPizza
