import type { Request, Response, NextFunction } from "express"
import crypto from "crypto"

import UserModel from "../models/user.js"
import CartModel from "../models/cart.js"

export const cartAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const auth = req.headers.authorization
    const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null

    let user = null

    if (token) {
      const tokenHash = crypto.createHash("sha256").update(token).digest("hex")

      user = await UserModel.findOne({ tokenHash })
    }

    // No token or invalid token > create a new session
    if (!user) {
      const newToken = crypto.randomBytes(32).toString("hex")

      const tokenHash = crypto
        .createHash("sha256")
        .update(newToken)
        .digest("hex")

      const cart = await CartModel.create({
        items: [],
      })

      user = await UserModel.create({
        tokenHash,
        cartId: cart._id,
      })

      console.log("New user created:", tokenHash)

      res.setHeader("X-User-Token", newToken)
    } else {
      console.log("Existing user found:", user.tokenHash)
      res.removeHeader("X-User-Token")
    }

    req.user = user

    next()
  } catch (error) {
    console.error("Cart authentication failed:", error)
    res.status(500).json({
      message: "Failed to authenticate cart",
    })
  }
}
