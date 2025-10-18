// src/pages/Checkout.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart();
  const [delivery, setDelivery] = useState({ name: "", address: "", phone: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDelivery((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    if (!delivery.name || !delivery.address || !delivery.phone) {
      alert("Please fill in all delivery details.");
      return;
    }
    alert("Order placed successfully!");
    clearCart();
    navigate("/");
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* Cart Items Section */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 mb-6 shadow">
        {cart.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300 py-6">
            Your cart is empty.
          </p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 items-center border-b border-gray-200 dark:border-gray-700 py-4 gap-4"
            >
              {/* Product info */}
              <div className="col-span-6 flex items-center gap-4 min-w-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-contain flex-shrink-0"
                />
                <div className="min-w-0">
                  <p
                    className="font-medium truncate w-48 sm:w-64 md:w-80 text-gray-900 dark:text-white"
                    title={item.title}
                  >
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.price}
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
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

              {/* Price + Remove */}
              <div className="col-span-3 text-right">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center text-xl font-semibold mb-6">
        <span>Total:</span>
        <span>{total.toFixed(2)}</span>
      </div>

      {/* Delivery Details */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow mb-6">
        <h2 className="text-2xl font-semibold mb-4">Delivery Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={delivery.name}
            onChange={handleChange}
            className="border dark:border-gray-600 p-2 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-white"
          />
          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            value={delivery.phone}
            onChange={handleChange}
            className="border dark:border-gray-600 p-2 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-white"
          />
          <textarea
            name="address"
            placeholder="Delivery Address"
            value={delivery.address}
            onChange={handleChange}
            rows={3}
            className="border dark:border-gray-600 p-2 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-white sm:col-span-2"
          ></textarea>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate("/cart")}
          className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg"
        >
          ← Back to Cart
        </button>
        <button
          onClick={handlePlaceOrder}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
