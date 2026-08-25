import { createContext, useEffect, useState, type ReactNode } from "react"

import type { Cart } from "@/types/cart"

import {
  getCart,
  addToCart as addToCartApi,
  updateCartItem as updateCartItemApi,
  removeCartItem as removeCartItemApi,
  clearCart as clearCartApi,
} from "@/services/cartService"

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

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<CartContextType | null>(null)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(true)
  const [totalItems, setTotalItems] = useState(0)
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart()
        setCart(data)
        setTotalItems(data.items.length ?? 0)
        console.log("Cart fetched successfully:", data)
      } catch (error) {
        console.error("Failed to fetch cart:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCart()
  }, [])

  useEffect(() => {
    const updateTotalItems = () => {
      if (cart) {
        setTotalItems(cart.items.length)
      }
    }

    updateTotalItems()
  }, [cart])

  const getPizzaQuantity = (pizzaId: string) => {
    const item = cart?.items.find((item) => item.pizzaId === pizzaId)

    return item?.quantity ?? 0
  }

  const addToCart = async (
    pizzaId: string,
    quantity = 1,
    ingredientIds: string[] = []
  ) => {
    const data = await addToCartApi(pizzaId, quantity, ingredientIds)

    setCart(data)
  }

  const updateCartItem = async (
    cartItemId: string,
    quantity: number,
    ingredientIds: string[] = []
  ) => {
    const data = await updateCartItemApi(cartItemId, quantity, ingredientIds)

    setCart(data)
  }

  const removeCartItem = async (cartItemId: string) => {
    const data = await removeCartItemApi(cartItemId)

    setCart(data)
  }

  const clearCart = async () => {
    await clearCartApi()

    setCart({
      ...cart!,
      items: [],
    })
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        loading,
        getPizzaQuantity,
        addToCart,
        updateCartItem,
        removeCartItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
