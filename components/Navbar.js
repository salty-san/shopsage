import Link from "next/link";
import { useCart } from "../pages/_app";
import { useState } from "react";
import { useRouter } from "next/router";

export default function Navbar() {
  const { cartCount, user, setUser } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout");
    setUser(null);
    router.push("/");
  };

  return (
    <nav className="bg-[#1a1a18] text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl font-bold tracking-tight text-amber-400">
          ShopSage
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <Link href="/products" className="hover:text-amber-400 transition-colors">Shop</Link>
          {user?.isAdmin && (
            <Link href="/admin" className="hover:text-amber-400 transition-colors">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-5">
          {user ? (
            <div className="flex items-center gap-4 text-sm">
              <Link href="/orders" className="hover:text-amber-400 transition-colors hidden md:block">
                Orders
              </Link>
              <span className="text-gray-400 hidden md:block">Hi, {user.name.split(" ")[0]}</span>
              <button onClick={logout} className="text-gray-400 hover:text-white text-xs uppercase tracking-wider transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-sm">
              <Link href="/login" className="hover:text-amber-400 transition-colors">Login</Link>
              <Link href="/signup" className="bg-amber-600 hover:bg-amber-500 px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors">
                Sign Up
              </Link>
            </div>
          )}

          <Link href="/cart" className="relative">
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
