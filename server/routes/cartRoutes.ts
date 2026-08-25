import { Router } from "express"
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../controllers/cartController.js"
import { cartAuth } from "../middleware/cartAuth.js"

const router = Router()

router.use(cartAuth)

router.get("/", getCart)
router.post("/items", addToCart)
router.put("/items/:cartItemId", updateCartItem)
router.delete("/items/:cartItemId", removeCartItem)
router.delete("/", clearCart)

export default router
