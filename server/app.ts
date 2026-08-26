import cors from "cors"
import express from "express"
import path from "path"

import pizzaRoutes from "./routes/pizzaRoutes"
import ingredientRoutes from "./routes/ingredientRoutes"
import cartRoutes from "./routes/cartRoutes"

const app = express()

app.use(
  cors({
    exposedHeaders: ["X-User-Token"],
  })
)

app.use(express.json())

app.use("/api/pizzas", pizzaRoutes)
app.use("/api/ingredients", ingredientRoutes)
app.use("/api/cart", cartRoutes)

app.get("/api/health", (_req, res) => {
  res.json({ message: "Pizzeria API is running" })
})

const frontendPath = path.join(__dirname, "../dist")

app.use(express.static(frontendPath))

app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next()
  }

  res.sendFile("index.html", {
    root: frontendPath, // Allow hidden / dot files to be served, which otherwise throws NotFoundError
  })
})

export default app
