import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-xl shadow hover:shadow-lg bg-white dark:bg-gray-800 transition transform hover:-translate-y-1 p-4 flex flex-col items-center">
      <Link to={`/product/{product.id}`} className="flex flex-col items-center">
        <img src={product.image} alt={product.title} className="h-40 object-contain mb-2" />
        <h3 className="text-center font-semibold text-sm line-clamp-2">{product.title}</h3>
      </Link>
      <p className="text-blue-600 font-medium mt-2">{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
