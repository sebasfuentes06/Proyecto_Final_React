import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
  userId: String, // 🔥 quién compra
  products: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
    },
  ],
  total: Number,
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Sale", saleSchema);