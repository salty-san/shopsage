import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useCart } from "./_app";
import { useRouter } from "next/router";

const EMPTY = { name: "", description: "", price: "", image: "", category: "Electronics", stock: "10" };

export default function Admin() {
  const { user } = useCart();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (user && !user.isAdmin) router.push("/");
    if (!user) router.push("/login");
    fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  const addProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) }),
    });
    setLoading(false);
    if (res.ok) {
      setMsg("✅ Product added!");
      setForm(EMPTY);
      fetchProducts();
    } else {
      const d = await res.json();
      setMsg("❌ " + d.error);
    }
    setTimeout(() => setMsg(""), 3000);
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-bold mb-10">Admin Panel</h1>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Add Product Form */}
          <div className="bg-white p-8">
            <h2 className="font-display text-2xl font-bold mb-6">Add New Product</h2>
            {msg && <p className="text-sm mb-4 p-3 bg-gray-50">{msg}</p>}

            <form onSubmit={addProduct} className="space-y-4">
              {[
                { label: "Product Name", key: "name", type: "text" },
                { label: "Image URL", key: "image", type: "url" },
                { label: "Price (₹)", key: "price", type: "number" },
                { label: "Stock", key: "stock", type: "number" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block mb-1">{label}</label>
                  <input
                    type={type}
                    required
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-amber-600 text-sm"
                  />
                </div>
              ))}

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-amber-600 text-sm bg-white"
                >
                  {["Electronics", "Fashion", "Home", "Books"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-amber-600 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a1a18] text-white py-4 text-sm uppercase tracking-widest font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Adding..." : "Add Product"}
              </button>
            </form>
          </div>

          {/* Product List */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">All Products ({products.length})</h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {products.map((p) => (
                <div key={p._id} className="bg-white p-4 flex items-center gap-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-14 h-14 object-cover flex-shrink-0"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/56?text=P"; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{p.name}</p>
                    <p className="text-amber-700 text-sm font-bold">₹{p.price.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">{p.category} · {p.stock} in stock</p>
                  </div>
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="text-red-400 hover:text-red-600 text-sm font-semibold flex-shrink-0 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {products.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-10">No products yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
