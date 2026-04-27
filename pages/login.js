import { useState } from "react";
import { useCart } from "./_app";
import { useRouter } from "next/router";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useCart();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error);
    setUser(data.user);
    router.push("/");
  };

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-10 w-full max-w-md">
          <h1 className="font-display text-3xl font-bold mb-2">Welcome back</h1>
          <p className="text-gray-500 text-sm mb-8">Sign in to your ShopSage account</p>

          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3">{error}</p>}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block mb-1">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-amber-600 text-sm"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block mb-1">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-amber-600 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1a1a18] text-white py-4 text-sm uppercase tracking-widest font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-amber-700 font-semibold hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
