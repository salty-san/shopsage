import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Link from "next/link";

export default function Home({ featured }) {
  return (
    <div className="min-h-screen" style={{ background: "#faf7f2" }}>
      <Navbar />

      {/* Hero */}
      <section className="bg-[#1a1a18] text-white py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Premium Shopping Experience
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Curated for the <br />
            <span className="text-amber-400">Discerning</span> Buyer
          </h1>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Discover handpicked products across categories — quality you can trust, prices you'll love.
          </p>
          <Link href="/products" className="inline-block bg-amber-600 hover:bg-amber-500 text-white font-semibold px-10 py-4 text-sm uppercase tracking-widest transition-colors">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl font-bold text-center mb-10">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Electronics", "Fashion", "Home", "Books"].map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className="bg-white border border-gray-200 p-8 text-center hover:border-amber-600 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-2">
                {cat === "Electronics" ? "💻" : cat === "Fashion" ? "👗" : cat === "Home" ? "🏠" : "📚"}
              </div>
              <p className="font-semibold text-sm uppercase tracking-wider group-hover:text-amber-700 transition-colors">
                {cat}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-3xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-amber-700 text-sm uppercase tracking-wider font-semibold hover:underline">
            View All →
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🛍️</p>
            <p className="font-display text-xl">No products yet.</p>
            <p className="text-sm mt-2">Add products from the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a18] text-gray-400 py-10 text-center text-sm">
        <p className="font-display text-white text-xl mb-2">ShopSage</p>
        <p>Built with Next.js · MongoDB · JWT Auth</p>
        <p className="mt-2 text-xs">© 2024 Sanya Gupta</p>
      </footer>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products`);
    const products = await res.json();
    return { props: { featured: products.slice(0, 6) } };
  } catch {
    return { props: { featured: [] } };
  }
}
