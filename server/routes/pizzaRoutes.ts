import { Router } from "express"
import { getPizzaById, getPizzas } from "../controllers/pizzaController.js"

const router = Router()

router.get("/", getPizzas)
router.get("/:id", getPizzaById)

export default router
