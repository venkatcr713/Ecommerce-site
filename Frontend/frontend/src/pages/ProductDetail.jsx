import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6">
      <button onClick={() => navigate(-1)} className="text-blue-600 mb-4">← Back</button>
      <div className="flex flex-col md:flex-row gap-8 items-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <img src={product.image} alt={product.title} className="h-64 object-contain" />
        <div>
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">{product.description}</p>
          <p className="text-xl font-semibold mt-4 text-blue-600">{product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
