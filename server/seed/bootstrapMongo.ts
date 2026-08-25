import Pizza from "../models/pizza.js"
import Ingredient from "../models/ingredient.js"
import { pizzas } from "./pizzas.js"
import { ingredients } from "./ingredients.js"

export const bootstrapMongo = async () => {
  const pizzaCount = await Pizza.countDocuments()
  const ingredientCount = await Ingredient.countDocuments()

  if (pizzaCount === 0) {
    await Pizza.insertMany(pizzas)
    console.log("Seeded pizzas")
  }

  if (ingredientCount === 0) {
    await Ingredient.insertMany(ingredients)
    console.log("Seeded ingredients")
  }
}
