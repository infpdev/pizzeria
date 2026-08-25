import mongoose, { Schema } from "mongoose"

const cartIngredientSchema = new Schema({
  ingredientId: {
    type: Schema.Types.ObjectId,
    ref: "Ingredient",
    required: true,
  },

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
})

const cartItemSchema = new Schema(
  {
    pizzaId: {
      type: Schema.Types.ObjectId,
      ref: "Pizza",
      required: true,
    },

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

    isVeg: {
      type: Boolean,
      required: true,
    },

    ingredients: {
      type: [cartIngredientSchema],
      default: [],
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: true }
)

const cartSchema = new Schema(
  {
    items: {
      type: [cartItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

export interface CartIngredient {
  ingredientId: string
  name: string
  price: number
  image: string
}

export interface CartItem {
  pizzaId: string
  name: string
  price: number
  image: string
  isVeg: boolean
  quantity: number
  ingredients: CartIngredient[]
}

export interface Cart {
  _id: string
  items: CartItem[]
}

export default mongoose.model("Cart", cartSchema)
