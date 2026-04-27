import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import { signToken } from "../../../lib/auth";
import { serialize } from "cookie";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const match = await user.comparePassword(password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  const token = signToken({ id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin });

  res.setHeader("Set-Cookie", serialize("token", token, {
    httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7,
  }));

  res.json({ message: "Logged in", user: { name: user.name, email: user.email, isAdmin: user.isAdmin } });
}
