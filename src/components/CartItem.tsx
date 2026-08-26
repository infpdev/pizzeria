import { VegBadge } from "@/components/PizzaCard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { useCart } from "@/context/cartContext/useCart"
import type { CartItem as CartItemType } from "@/types/cart"
import { Minus, Plus, Trash2 } from "lucide-react"

function CartItem({
  item,
  description,
  readOnly = false,
}: {
  item: CartItemType
  description?: string
  readOnly?: boolean
}) {
  const { updateCartItem, removeCartItem } = useCart()

  const unitPrice =
    item.price +
    item.ingredients.reduce((sum, ingredient) => sum + ingredient.price, 0)

  const ingredientIds = item.ingredients.map(
    (ingredient) => ingredient.ingredientId
  )

  const handleIncrement = () =>
    updateCartItem(item._id, item.quantity + 1, ingredientIds)

  const handleDecrement = () => {
    if (item.quantity <= 1) removeCartItem(item._id)
    else updateCartItem(item._id, item.quantity - 1, ingredientIds)
  }

  return (
    <Card className="group flex h-full flex-col pt-0 shadow-card transition-shadow hover:shadow-lg">
      <div className="h-56 w-full overflow-hidden rounded-t-xl">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover brightness-70 transition-all duration-500 group-hover:scale-115 group-hover:brightness-100"
        />
      </div>

      <CardContent className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
          <VegBadge isVeg={item.isVeg} />
        </div>

        {description && (
          <p className="text-base text-foreground/60">{description}</p>
        )}

        {item.ingredients.length > 0 && (
          <div>
            <p className="text-sm font-semibold">Toppings</p>
            <p className="text-sm text-muted-foreground">
              {item.ingredients.map((ingredient) => ingredient.name).join(", ")}
            </p>
          </div>
        )}

        <p className="mt-auto text-lg font-bold text-primary">
          ₹{unitPrice.toLocaleString("en-IN")}
        </p>
      </CardContent>

      {!readOnly && (
        <CardFooter className="justify-center p-2">
          <div className="flex w-full items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5">
            <Button variant="ghost" size="icon-sm" onClick={handleDecrement}>
              {item.quantity === 1 ? <Trash2 /> : <Minus />}
            </Button>

            <span className="min-w-6 text-center text-base font-semibold">
              {item.quantity}
            </span>

            <Button variant="ghost" size="icon-sm" onClick={handleIncrement}>
              <Plus />
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}

export default CartItem
