import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  user:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name:     String,
    price:    Number,
    quantity: Number,
    image:    String,
  }],
  total:   { type: Number, required: true },
  status:  { type: String, default: "placed", enum: ["placed", "shipped", "delivered"] },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
