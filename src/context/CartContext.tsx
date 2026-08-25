import { createContext, useEffect, useState, type ReactNode } from "react"

import type { Cart } from "@/types/cart"

import {
  getCart,
  addToCart as addToCartApi,
  updateCartItem as updateCartItemApi,
  removeCartItem as removeCartItemApi,
  clearCart as clearCartApi,
} from "@/services/cartService"
import { useLoadingSpinner } from "./LoadingSpinnerContext"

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

  const { showSpinnerForFetch, hideSpinner } = useLoadingSpinner()

  const preloadImages = (urls: string[]) => {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise<void>((resolve) => {
            const img = new Image()

            img.onload = () => resolve()
            img.onerror = () => resolve()

            img.src = url
          })
      )
    )
  }

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart()

        await preloadImages(data.items.map((item) => item.image))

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
    const finishSpinner = showSpinnerForFetch()

    try {
      const data = await addToCartApi(pizzaId, quantity, ingredientIds)
      setCart(data)
    } catch (error) {
      console.error("Failed to add item to cart:", error)
    } finally {
      finishSpinner()
    }
  }

  const updateCartItem = async (
    cartItemId: string,
    quantity: number,
    ingredientIds: string[] = []
  ) => {
    const finishSpinner = showSpinnerForFetch()

    try {
      const data = await updateCartItemApi(cartItemId, quantity, ingredientIds)
      setCart(data)
    } catch (error) {
      console.error("Failed to update cart item:", error)
    } finally {
      finishSpinner()
    }
  }

  const removeCartItem = async (cartItemId: string) => {
    const finishSpinner = showSpinnerForFetch()

    try {
      const data = await removeCartItemApi(cartItemId)
      setCart(data)
    } catch (error) {
      console.error("Failed to remove cart item:", error)
    } finally {
      finishSpinner()
    }
  }

  const clearCart = async () => {
    const finishSpinner = showSpinnerForFetch()

    try {
      await clearCartApi()

      setCart({
        ...cart!,
        items: [],
      })
    } catch (error) {
      console.error("Failed to clear cart:", error)
    } finally {
      finishSpinner()
      hideSpinner()
    }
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
