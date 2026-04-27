import Navbar from "../components/Navbar";
import { useCart } from "./_app";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Cart() {
  const { cart, removeFromCart, clearCart, cartTotal, user } = useCart();
  const [placing, setPlacing] = useState(false);
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const placeOrder = async () => {
    if (!user) return router.push("/login");
    setPlacing(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((i) => ({
          product: i._id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
        total: cartTotal,
      }),
    });

    setPlacing(false);
    if (res.ok) {
      clearCart();
      setMsg("✅ Order placed successfully!");
      setTimeout(() => router.push("/orders"), 1500);
    } else {
      setMsg("❌ Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-bold mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🛒</p>
            <p className="font-display text-xl mb-4">Your cart is empty</p>
            <Link href="/products" className="btn-primary inline-block">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item._id} className="bg-white p-4 flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover flex-shrink-0"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/80x80?text=P"; }}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-amber-700 font-bold">₹{item.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors text-xl"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 h-fit">
              <h2 className="font-display text-xl font-bold mb-4 pb-4 border-b">Order Summary</h2>
              <div className="flex justify-between mb-2 text-sm">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4 mb-6">
                <span>Total</span>
                <span className="text-amber-800">₹{cartTotal.toLocaleString()}</span>
              </div>

              {msg && <p className="text-sm mb-4 text-center">{msg}</p>}

              <button
                onClick={placeOrder}
                disabled={placing}
                className="w-full bg-amber-700 text-white py-3 text-sm uppercase tracking-wider font-semibold hover:bg-amber-800 transition-colors disabled:opacity-50"
              >
                {placing ? "Placing..." : "Place Order"}
              </button>
              <button
                onClick={clearCart}
                className="w-full mt-3 border border-gray-300 text-gray-500 py-3 text-sm uppercase tracking-wider hover:border-red-400 hover:text-red-400 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
