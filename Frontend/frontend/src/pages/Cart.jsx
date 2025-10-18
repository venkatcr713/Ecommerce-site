// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const navigate = useNavigate();

  const total = cart?.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;
    return sum + price * qty;
  }, 0);

  if (!cart || cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty 🛒</h2>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.map((item) => (
  <div
    key={item.id}
    className="grid grid-cols-12 items-center border-b border-gray-300 dark:border-gray-700 py-4 gap-4"
  >
    {/* Product image + details */}
    <div className="col-span-6 flex items-center gap-4 min-w-0">
      <img
        src={item.image}
        alt={item.title}
        className="w-16 h-16 object-contain flex-shrink-0"
      />
      <div className="min-w-0">
        {/* Title with ellipsis */}
        <p className="font-medium truncate w-48 sm:w-64 md:w-80" title={item.title}>
          {item.title}
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          {item.price}
        </p>
      </div>
    </div>

    {/* Quantity controls */}
    <div className="col-span-3 flex justify-center items-center space-x-2">
      <button
        onClick={() => decreaseQuantity(item.id)}
        className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        −
      </button>
      <span className="w-6 text-center">{item.quantity}</span>
      <button
        onClick={() => increaseQuantity(item.id)}
        className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        +
      </button>
    </div>

    {/* Price + remove */}
    <div className="col-span-3 text-right">
      <p className="font-semibold">
        {(Number(item.price) * Number(item.quantity)).toFixed(2)}
      </p>
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-sm text-red-500 hover:underline"
      >
        Remove
      </button>
    </div>
  </div>
))}



      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
        >
          ← Back
        </button>
        <p className="text-xl font-semibold">
          Total: {Number(total || 0).toFixed(2)}
        </p>
        <button
          onClick={() => navigate("/checkout")}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
        >
          Checkout →
        </button>
      </div>
    </div>
  );
}
