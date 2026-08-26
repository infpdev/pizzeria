import { useEffect, useState, type ReactNode } from "react"

import type { Cart } from "@/types/cart"

import {
  getCart,
  addToCart as addToCartApi,
  updateCartItem as updateCartItemApi,
  removeCartItem as removeCartItemApi,
  clearCart as clearCartApi,
} from "@/services/cartService"
import { preloadImages } from "@/utils/preloadImages"
import { useLoadingSpinner } from "../loadingSpinner/useLoadingSpinner"
import { CartContext } from "./CartContext"

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(true)
  const [totalItems, setTotalItems] = useState(0)

  const { showSpinnerForFetch } = useLoadingSpinner()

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
