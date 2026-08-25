import type { Request, Response } from "express"

import CartModel from "../models/cart.js"
import PizzaModel from "../models/pizza.js"
import IngredientModel from "../models/ingredient.js"

export const getCart = async (req: Request, res: Response) => {
  // GET    /api/cart
  // eg: http://localhost:5000/api/cart

  try {
    const cart = await CartModel.findById(req.user.cartId)

    if (!cart) {
      res.status(404).json({ message: "Cart not found" })
      return
    }

    console.log("Cart fetched successfully")

    res.status(200).json(cart)
  } catch (error) {
    console.error("Error fetching cart:", error)
    res.status(500).json({ message: "Failed to fetch cart" })
  }
}

export const addToCart = async (req: Request, res: Response) => {
  // POST /api/cart/:cartId/items
  // body: { pizzaId: string, quantity: number, ingredientIds: string[] }

  try {
    const cart = await CartModel.findById(req.user.cartId)

    if (!cart) {
      res.status(404).json({ message: "Cart not found" })
      return
    }

    const {
      pizzaId,
      quantity,
      ingredientIds = [],
    }: { pizzaId: string; quantity: number; ingredientIds: string[] } = req.body

    if (!pizzaId || !quantity) {
      res.status(400).json({
        message: "PizzaModel ID and quantity are required",
      })
      return
    }

    const pizza = await PizzaModel.findById(pizzaId)

    if (!pizza) {
      res.status(404).json({ message: "PizzaModel not found" })
      return
    }

    const ingredients = await IngredientModel.find({
      _id: { $in: ingredientIds },
    })

    const item = {
      pizzaId: pizza._id,
      name: pizza.name,
      price: pizza.price,
      image: pizza.image,
      isVeg: pizza.isVeg,
      ingredients: ingredients.map((ingredient) => ({
        ingredientId: ingredient._id,
        name: ingredient.name,
        price: ingredient.price,
        image: ingredient.image,
      })),
      quantity,
    }

    console.log("Adding item to cart:", item)

    cart.items.push(item)

    await cart.save()

    res.status(201).json(cart)
  } catch (error) {
    console.error("Failed to add item to cart:", error)
    res.status(500).json({ message: "Failed to add item to cart" })
  }
}

export const updateCartItem = async (
  req: Request<{ cartItemId: string }>,
  res: Response
) => {
  // PUT /api/cart/:cartId/items/:cartItemId
  // body: { quantity: number, ingredientIds: string[] }

  try {
    const cart = await CartModel.findById(req.user.cartId)
    const cartItemId = req.params.cartItemId

    if (!cart) {
      res.status(404).json({ message: "CartModel not found" })
      return
    }

    if (!cartItemId) {
      res.status(400).json({ message: "CartModel item ID not provided" })
      return
    }

    const { quantity, ingredientIds = [] } = req.body

    if (!quantity) {
      res.status(400).json({ message: "Quantity is required" })
      return
    }

    console.log("Requested item ID:", cartItemId)

    console.log(
      "Items in cart:",
      cart.items.map((item) => ({
        _id: item._id,
        pizzaId: item.pizzaId,
        quantity: item.quantity,
      }))
    )

    const cartItem = cart.items.id(cartItemId)

    if (!cartItem) {
      res.status(404).json({ message: "CartModel item not found" })
      return
    }

    const ingredients = await IngredientModel.find({
      _id: { $in: ingredientIds },
    })

    cartItem.quantity = quantity

    cartItem.ingredients.splice(0, cartItem.ingredients.length)

    cartItem.ingredients.push(
      ...ingredients.map((ingredient) => ({
        ingredientId: ingredient._id,
        name: ingredient.name,
        price: ingredient.price,
        image: ingredient.image,
      }))
    )

    console.log("Updating cart item:", cartItem)

    await cart.save()

    res.status(200).json(cart)
  } catch (error) {
    console.error("Failed to update cart item:", error)
    res.status(500).json({ message: "Failed to update cart item" })
  }
}

export const removeCartItem = async (
  req: Request<{ cartItemId: string }>,
  res: Response
) => {
  try {
    const cart = await CartModel.findById(req.user.cartId)

    if (!cart) {
      res.status(404).json({ message: "Cart not found" })
      return
    }

    const cartItemId = req.params.cartItemId

    if (!cartItemId) {
      res.status(400).json({ message: "Cart item ID not provided" })
      return
    }

    const cartItem = cart.items.id(cartItemId)

    if (!cartItem) {
      res.status(404).json({ message: "Cart item not found" })
      return
    }

    console.log("Removing cart item:", cartItem)

    cartItem.deleteOne()
    await cart.save()

    res.status(200).json(cart)
  } catch (error) {
    console.error("Failed to remove cart item:", error)
    res.status(500).json({ message: "Failed to remove cart item" })
  }
}
export const clearCart = async (req: Request, res: Response) => {
  // DELETE /api/cart/:cartId
  // eg: http://localhost:5000/api/cart/12345/clear

  try {
    const cart = await CartModel.findById(req.user.cartId)

    if (!cart) {
      res.status(404).json({ message: "Cart not found" })
      return
    }

    console.log("Clearing cart")
    cart.items.splice(0, cart.items.length)
    await cart.save()

    res.status(200).json({ message: "Cart cleared successfully" })
  } catch (error) {
    console.error("Failed to clear cart:", error)
    res.status(500).json({ message: "Failed to clear cart" })
  }
}
