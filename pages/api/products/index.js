import { connectDB } from "../../../lib/db";
import Product from "../../../models/Product";
import { verifyToken } from "../../../lib/auth";
import { parse } from "cookie";

export default async function handler(req, res) {
  await connectDB();

  if (req.method === "GET") {
    const { category, search } = req.query;
    let query = {};
    if (category && category !== "all") query.category = category;
    if (search) query.name = { $regex: search, $options: "i" };
    const products = await Product.find(query).sort({ createdAt: -1 });
    return res.json(products);
  }

  if (req.method === "POST") {
    const cookies = parse(req.headers.cookie || "");
    const user = verifyToken(cookies.token);
    if (!user || !user.isAdmin)
      return res.status(403).json({ error: "Admin access required" });

    const { name, description, price, image, category, stock } = req.body;
    const product = await Product.create({ name, description, price, image, category, stock });
    return res.status(201).json(product);
  }

  res.status(405).end();
}
