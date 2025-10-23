"use client";
import { useState, useEffect } from "react";

type CartItem = {
  name: string;
  price: string;
};

interface CartProps {
  open: boolean;
  onClose: () => void;
}

export default function Cart({ open, onClose }: CartProps) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("auroraCart");
    setCart(stored ? JSON.parse(stored) : []);
  }, [open]);

  function removeItem(index: number) {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("auroraCart", JSON.stringify(updated));
  }

  function clearCart() {
    setCart([]);
    localStorage.removeItem("auroraCart");
  }

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace("$", "")), 0);

  if (!open) return null;

  return (
    <div className="fixed top-0 right-0 z-50 w-96 max-w-full h-full bg-white/95 rounded-l-2xl shadow-2xl border-l border-purple-300 flex flex-col overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 font-bold text-lg flex items-center justify-between">
        Cart
        <button aria-label="Close cart" onClick={onClose} className="text-white hover:text-gray-200 text-2xl">×</button>
      </div>
      <div className="flex-1 px-4 py-2 overflow-y-auto" style={{ maxHeight: 480 }}>
        {cart.length === 0 ? (
          <div className="text-center text-gray-500 mt-16">Your cart is empty.</div>
        ) : (
          <ul className="space-y-4">
            {cart.map((item, i) => (
              <li key={i} className="flex items-center justify-between bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl px-4 py-3 shadow">
                <div>
                  <div className="font-bold text-purple-700">{item.name}</div>
                  <div className="text-sm text-gray-600">{item.price}</div>
                </div>
                <button onClick={() => removeItem(i)} className="text-pink-500 hover:text-red-600 font-bold text-lg">×</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="px-4 py-4 border-t border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-lg">Total:</span>
          <span className="font-bold text-purple-600 text-xl">${total.toFixed(2)}</span>
        </div>
        <button onClick={clearCart} className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform mb-2">Clear Cart</button>
        <button className="w-full px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:scale-105 transition-transform">Checkout</button>
      </div>
    </div>
  );
}
