import Link from "next/link";
import { useCart } from "../pages/_app";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card-hover bg-white group">
      <Link href={`/product/${product._id}`}>
        <div className="overflow-hidden aspect-square bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.src = "https://via.placeholder.com/400x400?text=Product"; }}
          />
        </div>
      </Link>

      <div className="p-4">
        <span className="text-xs uppercase tracking-widest text-amber-700 font-semibold">
          {product.category}
        </span>
        <Link href={`/product/${product._id}`}>
          <h3 className="font-display text-lg font-semibold mt-1 hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mt-4">
          <span className="font-display text-xl font-bold text-amber-800">
            ₹{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-[#1a1a18] text-white text-xs uppercase tracking-wider px-4 py-2 hover:bg-amber-700 transition-colors font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
