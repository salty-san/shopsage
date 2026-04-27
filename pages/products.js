import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { useRouter } from "next/router";

const CATEGORIES = ["all", "Electronics", "Fashion", "Home", "Books"];

export default function Products({ products, initialCategory }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory || "all");
  const router = useRouter();

  const filtered = products.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-bold mb-2">All Products</h1>
        <p className="text-gray-500 mb-8">{filtered.length} items found</p>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 px-4 py-3 flex-1 focus:outline-none focus:border-amber-600 bg-white text-sm"
          />
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold border transition-colors ${
                  category === cat
                    ? "bg-amber-700 text-white border-amber-700"
                    : "bg-white text-gray-600 border-gray-300 hover:border-amber-700 hover:text-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🔍</p>
            <p className="font-display text-xl">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export async function getServerSideProps({ query }) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products`);
    const products = await res.json();
    return { props: { products, initialCategory: query.category || "all" } };
  } catch {
    return { props: { products: [], initialCategory: "all" } };
  }
}
