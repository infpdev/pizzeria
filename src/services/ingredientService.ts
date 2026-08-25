import type { Ingredient } from "../types/ingredient"

const API_URL = "/api/ingredients"

export const getIngredients = async (): Promise<Ingredient[]> => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch ingredients")
  }

  return response.json()
}

export const getIngredientById = async (id: string): Promise<Ingredient> => {
  const response = await fetch(`${API_URL}/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch ingredient")
  }

  return response.json()
}
