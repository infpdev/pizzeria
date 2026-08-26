import CartItemComp from "@/components/CartItem"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useLoadingSpinner } from "@/context/loadingSpinner/useLoadingSpinner"
import { useCart } from "@/context/cartContext/useCart"
import type { page } from "@/App"
import type { CartItem } from "@/types/cart"
import type { Pizza } from "@/types/pizza"
import { ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"
import Banner from "/images/Banner.png"
import { preloadImages } from "@/utils/preloadImages"

const GST_RATE = 0.05

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`

const getUnitPrice = (item: CartItem) =>
  item.price +
  item.ingredients.reduce((sum, ingredient) => sum + ingredient.price, 0)

interface CartProps {
  setPage: (page: page) => void
  pizzas: Pizza[]
  setTitle: (title: string) => void
  setSubText: (subText: string) => void
}

function Cart({ setPage, pizzas, setTitle, setSubText }: CartProps) {
  const [initialLoad, setInitialLoad] = useState(true)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderedItems, setOrderedItems] = useState<CartItem[]>([])
  const { showSpinner, hideSpinner } = useLoadingSpinner()

  const { cart, loading, clearCart } = useCart()

  const items: CartItem[] = (cart?.items ?? []).filter(
    (item) => item.quantity > 0
  )
  const displayedItems = orderSuccess ? orderedItems : items
  const totalQuantity = displayedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )
  const subtotal = displayedItems.reduce(
    (sum, item) => sum + getUnitPrice(item) * item.quantity,
    0
  )
  const gst = Math.round(subtotal * GST_RATE)
  const total = subtotal + gst

  useEffect(() => {
    const initialLoadFunc = async () => {
      await preloadImages([Banner])
      if (loading) {
        showSpinner()
      } else {
        setInitialLoad(false)
        hideSpinner()
      }
    }
    if (initialLoad) initialLoadFunc()
  }, [loading, showSpinner, hideSpinner, initialLoad])

  useEffect(() => {
    setTitle(orderSuccess ? "Your Order" : "Your Cart")
  }, [orderSuccess, setTitle])

  useEffect(() => {
    setSubText(
      orderSuccess
        ? `${orderedItems.length} ${
            orderedItems.length === 1 ? "pizza" : "pizzas"
          } ordered`
        : `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"} in your cart`
    )
  }, [orderSuccess, orderedItems.length, totalQuantity, setSubText])

  const toDescription = (item: CartItem) =>
    pizzas.find((pizza) => pizza._id === item.pizzaId)?.description

  const goToOrder = () => {
    showSpinner()
    setPage("order")
  }

  const handleCheckout = () => {
    showSpinner()

    setTimeout(() => {
      setOrderedItems([...items])
      setOrderSuccess(true)
      clearCart()
      hideSpinner()
    }, 500)
  }

  return (
    <>
      <div className="flex min-h-full flex-col items-center p-5 pt-8">
        {displayedItems.length === 0 ? (
          <div className="absolute top-1/2 mt-10 flex -translate-y-1/2 flex-col items-center justify-center gap-4">
            <ShoppingCart className="size-16 text-muted-foreground/50" />
            <p className="text-lg text-muted-foreground">Your cart is empty</p>
            <Button className="px-8 py-6 font-bold" onClick={goToOrder}>
              Browse Pizzas
            </Button>
          </div>
        ) : (
          <div
            className={`mt-8 flex w-full flex-col lg:flex-row ${displayedItems.length == 1 ? "max-w-5xl gap-35" : "max-w-7xl gap-10"}`}
          >
            {/* Cart pizzas */}
            <div
              className={`grid min-w-0 flex-1 grid-cols-1 content-start gap-10 self-start ${displayedItems.length == 1 ? "" : "sm:grid-cols-2"}`}
            >
              {displayedItems.map((item) => (
                <CartItemComp
                  key={item._id}
                  item={item}
                  description={toDescription(item)}
                  readOnly={orderSuccess}
                />
              ))}
            </div>

            {/* Summary panel */}
            <aside
              className={`w-full shrink-0 lg:w-88 ${
                displayedItems.length === 1 ? "lg:self-center" : "lg:self-start"
              }`}
            >
              <Card
                className={`overflow-hidden pt-0 shadow-card ${
                  orderSuccess ? "brightness-70" : ""
                }`}
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden">
                  <img
                    src="/images/Banner.png"
                    alt=""
                    className="h-full w-auto min-w-full object-cover blur-xs"
                  />
                  <p className="lobster-two-regular absolute text-[2.5rem] text-white drop-shadow-md">
                    Pizzeria
                  </p>
                </div>

                <CardContent className="flex flex-col gap-3 pt-4">
                  <ul className="divide-y rounded-lg border">
                    {displayedItems.map((item) => (
                      <li
                        key={item._id}
                        className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {item.ingredients.length > 0 && "Custom "}
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-muted-foreground">
                          {formatPrice(getUnitPrice(item) * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      GST ({GST_RATE * 100}%)
                    </span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                </CardContent>

                <CardFooter className="justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-base font-bold text-primary">
                    {formatPrice(total)}
                  </span>
                </CardFooter>
              </Card>

              {orderSuccess ? (
                <div className="mt-3 flex flex-col gap-2">
                  <p className="text-center text-sm font-medium text-green-600 dark:text-green-500">
                    Order placed!
                  </p>

                  <Button
                    size="lg"
                    className="w-full p-6 font-bold"
                    onClick={goToOrder}
                  >
                    Order More
                  </Button>
                </div>
              ) : (
                <Button
                  size="lg"
                  className="mt-3 w-full p-6 font-bold"
                  onClick={handleCheckout}
                >
                  <ShoppingCart />
                  Place Order
                </Button>
              )}
            </aside>
          </div>
        )}
      </div>
    </>
  )
}

export default Cart
