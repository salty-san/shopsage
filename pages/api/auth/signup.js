import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import { signToken } from "../../../lib/auth";
import { serialize } from "cookie";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();

  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "All fields required" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already registered" });

  const user = await User.create({ name, email, password });
  const token = signToken({ id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin });

  res.setHeader("Set-Cookie", serialize("token", token, {
    httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7,
  }));

  res.status(201).json({ message: "Account created", user: { name: user.name, email: user.email } });
}
