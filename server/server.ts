import "dotenv/config"
import app from "./app.js"
import { connectDB } from "./config/db.js"
import { bootstrapMongo } from "./seed/bootstrapMongo.js"

const PORT = process.env.PORT || 5000
const DOMAIN = process.env.RAILWAY_PUBLIC_DOMAIN

connectDB().then(async () => {
  app.listen(PORT, () => {
    console.log(
      `Server running on ${DOMAIN ? `https://${DOMAIN}` : `http://localhost:${PORT}`}`
    )
  })
  await bootstrapMongo()
})
