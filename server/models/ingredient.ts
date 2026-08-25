import mongoose, { Schema } from "mongoose"

export interface IngredientData {
  name: string
  price: number
  image: string
}

const ingredientSchema = new Schema(
  {
    name: {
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
  },
  {
    timestamps: true,
  }
)

export default mongoose.model("Ingredient", ingredientSchema)
