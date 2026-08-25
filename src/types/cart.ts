import type { Ingredient } from "./ingredient"

export interface CartIngredient extends Ingredient {
  ingredientId: string
}

export interface CartItem {
  _id: string
  pizzaId: string
  name: string
  price: number
  image: string
  isVeg: boolean
  ingredients: CartIngredient[]
  quantity: number
}

export interface Cart {
  cartId: string
  items: CartItem[]
}
