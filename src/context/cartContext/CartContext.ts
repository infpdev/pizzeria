import type { Cart } from "@/types/cart"
import { createContext } from "react"

interface CartContextType {
  cart: Cart | null
  loading: boolean
  totalItems: number

  getPizzaQuantity: (pizzaId: string) => number

  addToCart: (
    pizzaId: string,
    quantity?: number,
    ingredientIds?: string[]
  ) => Promise<void>

  updateCartItem: (
    cartItemId: string,
    quantity: number,
    ingredientIds?: string[]
  ) => Promise<void>

  removeCartItem: (cartItemId: string) => Promise<void>

  clearCart: () => Promise<void>
}

export const CartContext = createContext<CartContextType | null>(null)
