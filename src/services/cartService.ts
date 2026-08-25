import type { Cart } from "../types/cart"

const API_URL = "/api/cart"

const getToken = () => localStorage.getItem("userToken")

const getHeaders = () => {
  const token = getToken()

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export const getCart = async (): Promise<Cart> => {
  const response = await fetch(API_URL, {
    headers: getHeaders(),
    cache: "no-store",
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to fetch cart")
  }

  const newToken = response.headers.get("X-User-Token")

  if (newToken) {
    console.log("New user token received:", newToken)
    localStorage.setItem("userToken", newToken)
  } else {
    console.log("Requesting cart with existing token:", getToken())
  }

  return response.json()
}

export const addToCart = async (
  pizzaId: string,
  quantity: number,
  ingredientIds: string[] = []
): Promise<Cart> => {
  const response = await fetch(`${API_URL}/items`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      pizzaId,
      quantity,
      ingredientIds,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to add item to cart")
  }

  return response.json()
}

export const updateCartItem = async (
  cartItemId: string,
  quantity: number,
  ingredientIds: string[] = []
): Promise<Cart> => {
  const response = await fetch(`${API_URL}/items/${cartItemId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({
      quantity,
      ingredientIds,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to update cart item")
  }

  return response.json()
}

export const removeCartItem = async (cartItemId: string): Promise<Cart> => {
  const response = await fetch(`${API_URL}/items/${cartItemId}`, {
    method: "DELETE",
    headers: getHeaders(),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to remove cart item")
  }

  return response.json()
}

export const clearCart = async (): Promise<Cart> => {
  const response = await fetch(API_URL, {
    method: "DELETE",
    headers: getHeaders(),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to clear cart")
  }

  return response.json()
}
