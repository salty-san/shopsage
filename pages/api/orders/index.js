import { connectDB } from "../../../lib/db";
import Order from "../../../models/Order";
import { verifyToken } from "../../../lib/auth";
import { parse } from "cookie";

export default async function handler(req, res) {
  await connectDB();
  const cookies = parse(req.headers.cookie || "");
  const user = verifyToken(cookies.token);
  if (!user) return res.status(401).json({ error: "Login required" });

  if (req.method === "POST") {
    const { items, total } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: "Cart is empty" });
    const order = await Order.create({ user: user.id, items, total });
    return res.status(201).json(order);
  }

  if (req.method === "GET") {
    const orders = await Order.find({ user: user.id }).sort({ createdAt: -1 });
    return res.json(orders);
  }

  res.status(405).end();
}
