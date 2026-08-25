import type { Pizza } from "../types/pizza"

const API_URL = "/api/pizzas"

export const getPizzas = async (): Promise<Pizza[]> => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch pizzas")
  }

  return response.json()
}

export const getPizzaById = async (id: string): Promise<Pizza> => {
  const response = await fetch(`${API_URL}/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch pizza")
  }

  return response.json()
}
