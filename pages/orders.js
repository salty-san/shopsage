import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useCart } from "./_app";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Orders() {
  const { user } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!user) { router.push("/login"); return; }
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => { setOrders(data); setLoading(false); });
  }, [user]);

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-bold mb-8">Your Orders</h1>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">📦</p>
            <p className="font-display text-xl mb-4">No orders yet</p>
            <Link href="/products" className="btn-primary inline-block">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-white p-6">
                <div className="flex justify-between items-start mb-4 pb-4 border-b">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Order ID</p>
                    <p className="font-mono text-sm">{order._id}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs uppercase tracking-wider font-semibold px-3 py-1 ${
                      order.status === "delivered" ? "bg-green-100 text-green-700" :
                      order.status === "shipped" ? "bg-blue-100 text-blue-700" :
                      "bg-amber-100 text-amber-700"
                    }`}>
                      {order.status}
                    </span>
                    <p className="font-display font-bold text-lg text-amber-800 mt-1">
                      ₹{order.total.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/48?text=P"; }}
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity} · ₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-4">
                  Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
