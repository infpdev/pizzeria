import type { CartItem } from "@/types/cart"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { useCart } from "@/context/cartContext/useCart"
import type { Pizza } from "@/types/pizza"
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"

interface PizzaCardProps {
  pizza: Pizza
  forOrderPage?: boolean
  onSelect?: (pizza: Pizza) => void
}

interface VegBadgeProps {
  useBg?: boolean
  isVeg: boolean
}

export function VegBadge({ useBg = false, isVeg }: VegBadgeProps) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
      className={`flex size-4 shrink-0 items-center justify-center rounded-[3px] border-2 ${
        isVeg ? "border-green-600" : "border-red-600"
      } ${useBg ? "bg-background/10 opacity-100" : "opacity-70"} `}
    >
      <span
        className={`size-1.5 rounded-full ${
          isVeg ? "bg-green-600" : "bg-red-600"
        }`}
      />
    </span>
  )
}

function PizzaCard({ pizza, forOrderPage, onSelect }: PizzaCardProps) {
  const { cart, getPizzaQuantity, addToCart, updateCartItem, removeCartItem } =
    useCart()
  const cartItem: CartItem | undefined = cart?.items.find(
    (item) => item.pizzaId === pizza._id
  )
  const quantity = getPizzaQuantity(pizza._id)

  const handleAdd = () => {
    addToCart(pizza._id)
  }

  const handleIncrement = () => {
    if (!cartItem) return

    console.log(
      "Incrementing quantity for pizza: " +
        pizza.name +
        ", current quantity: " +
        quantity
    )

    updateCartItem(cartItem._id, quantity + 1)
  }

  const handleDecrement = () => {
    if (!cartItem) return

    if (quantity <= 1) {
      removeCartItem(cartItem._id)
      console.log(
        "Removing pizza from cart: " +
          pizza.name +
          ", current quantity: " +
          quantity
      )
    } else {
      updateCartItem(cartItem._id, quantity - 1)
      console.log(
        "Decrementing quantity for pizza: " +
          pizza.name +
          ", current quantity: " +
          quantity
      )
    }
  }

  if (!forOrderPage) {
    return (
      <Card
        onClick={() => onSelect?.(pizza)}
        title={`Build ${pizza.name}`}
        className="group flex h-full cursor-pointer flex-col pt-0 shadow-card transition-shadow hover:shadow-lg"
      >
        <div className="h-56 w-full overflow-hidden rounded-t-xl">
          <img
            src={pizza.image}
            alt={pizza.name}
            className="h-full w-full object-cover brightness-70 transition-all duration-500 group-hover:scale-115 group-hover:brightness-100"
          />
        </div>

        <CardContent className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">{pizza.name}</h2>

            <div className="flex items-center gap-2">
              <VegBadge useBg={false} isVeg={pizza.isVeg} />
              <span className="text-lg font-bold text-primary">
                ₹{pizza.price.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">{pizza.description}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="group flex h-full flex-col pt-0 shadow-card transition-shadow hover:shadow-lg">
      <div className="h-56 w-full overflow-hidden rounded-t-xl">
        <img
          src={pizza.image}
          alt={pizza.name}
          className={`h-full w-full object-cover brightness-70 transition-all duration-500 group-hover:scale-115 group-hover:brightness-100`}
        />
      </div>

      <CardContent className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg font-semibold">{pizza.name}</CardTitle>
          <VegBadge isVeg={pizza.isVeg} />
        </div>

        <p className="text-base text-foreground/60">{pizza.description}</p>

        <p className="mt-auto text-lg font-bold text-primary">
          ₹{pizza.price.toLocaleString("en-IN")}
        </p>
      </CardContent>

      <CardFooter className="justify-center p-2">
        {quantity === 0 ? (
          <Button className="w-full p-6 opacity-50!" onClick={handleAdd}>
            <ShoppingCart />
            Add to Cart
          </Button>
        ) : (
          <div className="flex w-full items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5">
            <Button variant="ghost" size="icon-sm" onClick={handleDecrement}>
              {quantity === 1 ? <Trash2 /> : <Minus />}
            </Button>

            <span className="min-w-6 text-center text-base font-semibold">
              {quantity}
            </span>

            <Button variant="ghost" size="icon-sm" onClick={handleIncrement}>
              <Plus />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

export default PizzaCard
