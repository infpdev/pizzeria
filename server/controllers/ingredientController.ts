import type { Request, Response } from "express"

import IngredientModel from "../models/ingredient.js"

export const getIngredients = async (_req: Request, res: Response) => {
  try {
    const ingredients = await IngredientModel.find()

    res.status(200).json(ingredients)
  } catch (error) {
    console.error("Error fetching ingredients:", error)
    res.status(500).json({ message: "Failed to fetch ingredients" })
  }
}

export const getIngredientById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const ingredientId = req.params.id

    if (!ingredientId) {
      res.status(400).json({ message: "Ingredient ID not provided" })
      return
    }

    const ingredient = await IngredientModel.findById(ingredientId)

    if (!ingredient) {
      res.status(404).json({ message: "Ingredient not found" })
      return
    }

    res.status(200).json(ingredient)
  } catch (error) {
    console.error("Error fetching ingredient:", error)
    res.status(500).json({ message: "Failed to fetch ingredient" })
  }
}
