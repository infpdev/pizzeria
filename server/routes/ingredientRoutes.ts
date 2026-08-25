import { Router } from "express"
import {
  getIngredients,
  getIngredientById,
} from "../controllers/ingredientController.js"

const router = Router()

router.get("/", getIngredients)
router.get("/:id", getIngredientById)

export default router
