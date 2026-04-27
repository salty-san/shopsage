import { connectDB } from "../../../lib/db";
import Product from "../../../models/Product";
import { verifyToken } from "../../../lib/auth";
import { parse } from "cookie";

export default async function handler(req, res) {
  await connectDB();
  const { id } = req.query;

  if (req.method === "GET") {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json(product);
  }

  if (req.method === "DELETE") {
    const cookies = parse(req.headers.cookie || "");
    const user = verifyToken(cookies.token);
    if (!user || !user.isAdmin)
      return res.status(403).json({ error: "Admin access required" });
    await Product.findByIdAndDelete(id);
    return res.json({ message: "Deleted" });
  }

  res.status(405).end();
}
