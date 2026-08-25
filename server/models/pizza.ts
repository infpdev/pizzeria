import mongoose, { Schema } from "mongoose"

export interface PizzaData {
  name: string
  description: string
  price: number
  image: string
  isVeg: boolean
}

const pizzaSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    isVeg: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model("Pizza", pizzaSchema)
