import Navbar from "../../components/Navbar";
import { useCart } from "../_app";
import { useState } from "react";
import Link from "next/link";

export default function ProductDetail({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return <div className="p-10 text-center">Product not found.</div>;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link href="/products" className="text-amber-700 text-sm uppercase tracking-wider font-semibold hover:underline mb-8 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-white overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://via.placeholder.com/600x600?text=Product"; }}
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-amber-700 font-semibold mb-2">
              {product.category}
            </span>
            <h1 className="font-display text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="border-t border-b border-gray-200 py-4 mb-6">
              <span className="font-display text-3xl font-bold text-amber-800">
                ₹{product.price.toLocaleString()}
              </span>
              <p className="text-sm text-gray-500 mt-1">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </div>

            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`py-4 text-sm uppercase tracking-widest font-semibold transition-all ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-[#1a1a18] text-white hover:bg-amber-700"
              }`}
            >
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            <Link href="/cart" className="mt-3 border border-amber-700 text-amber-700 py-4 text-sm uppercase tracking-widest font-semibold text-center hover:bg-amber-700 hover:text-white transition-all">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products/${params.id}`);
    if (!res.ok) return { props: { product: null } };
    const product = await res.json();
    return { props: { product } };
  } catch {
    return { props: { product: null } };
  }
}
