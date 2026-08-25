import type { Request, Response } from "express"

import PizzaModel from "../models/pizza.js"

export const getPizzas = async (_req: Request, res: Response) => {
  try {
    const pizzas = await PizzaModel.find()

    res.status(200).json(pizzas)
  } catch (error) {
    console.error("Error fetching pizzas:", error)
    res.status(500).json({ message: "Failed to fetch pizzas" })
  }
}

export const getPizzaById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const pizza = await PizzaModel.findById(req.params.id)

    if (!pizza) {
      res.status(404).json({ message: "Pizza not found" })
      return
    }

    res.status(200).json(pizza)
  } catch (error) {
    console.error("Error fetching pizza:", error)
    res.status(500).json({ message: "Failed to fetch pizza" })
  }
}
