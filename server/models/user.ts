import mongoose from "mongoose"

export interface User {
  cartId: mongoose.Types.ObjectId
  tokenHash: string
}

const userSchema = new mongoose.Schema<User>(
  {
    cartId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    tokenHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

export default mongoose.model<User>("User", userSchema)
