"use client";

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';

type CartItem = {
  name: string;
  price: string;
  quantity?: number;
};

interface CartProps {
  open: boolean;
  onClose: () => void;
  onCartChange?: () => void;
}

export default function Cart({ open, onClose, onCartChange }: CartProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [debugSnapshot, setDebugSnapshot] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const stored = localStorage.getItem("auroraCart");
    const parsed = stored ? JSON.parse(stored) : [];
    setCart(parsed);
    // Debug: log and expose a brief snapshot so it's easy to confirm what's being read
    try {
      console.debug('Cart opened — auroraCart:', stored);
      setDebugSnapshot(stored || '[]');
      setTimeout(() => setDebugSnapshot(null), 3000);
    } catch (e) {}
  }, [open]);

  function getCartItems() {
    const stored = localStorage.getItem("auroraCart");
    return stored ? JSON.parse(stored) : [];
  }

  function refresh() {
    const items = getCartItems();
    setCart(items);
    if (onCartChange) onCartChange();
  }

  // Listen for same-tab cart updates (Products.dispatchEvent cannot trigger 'storage' in same tab)
  useEffect(() => {
    function handleCartUpdated() {
      if (open) refresh();
      else if (onCartChange) onCartChange();
    }
    window.addEventListener('auroraCartUpdated', handleCartUpdated as EventListener);
    return () => window.removeEventListener('auroraCartUpdated', handleCartUpdated as EventListener);
  }, [open]);

  function updateItem(name: string, delta: number) {
    const items = getCartItems();
    const idx = items.findIndex((it: any) => it.name === name);
    if (idx === -1) return;
    items[idx].quantity = Math.max(0, (items[idx].quantity || 1) + delta);
    if (items[idx].quantity === 0) items.splice(idx, 1);
    localStorage.setItem("auroraCart", JSON.stringify(items));
    refresh();
  }

  function removeItem(index: number) {
    const items = getCartItems();
    const updated = items.filter((_: any, i: number) => i !== index);
    localStorage.setItem("auroraCart", JSON.stringify(updated));
    refresh();
  }

  function clearCart() {
    localStorage.removeItem("auroraCart");
    refresh();
    onClose();
  }

  function formatPrice(n: number) {
    return `$${n.toFixed(2)}`;
  }

  function handleCheckout() {
    const items = getCartItems();
    if (items.length === 0) return;
    const total = items.reduce((sum: number, item: any) => {
      const price = parseFloat((item.price || "").toString().replace(/[^0-9.]/g, "")) || 0;
      const qty = item.quantity || 1;
      return sum + price * qty;
    }, 0);
    const order = {
      date: new Date().toLocaleString(),
      items,
      total,
      timestamp: Date.now(),
    };
    const storedOrders = localStorage.getItem("auroraOrders");
    const orders = storedOrders ? JSON.parse(storedOrders) : [];
    orders.push(order);
    localStorage.setItem("auroraOrders", JSON.stringify(orders));
    // Notify other parts of the app (same-tab) that orders changed
    try {
      window.dispatchEvent(new CustomEvent('auroraOrdersUpdated'));
    } catch (e) {}
    localStorage.removeItem("auroraCart");
    refresh();
    if (onCartChange) onCartChange();
    onClose();
    // Show confirmation via a toast then navigate using Next router
    try { window.dispatchEvent(new CustomEvent('auroraToast', { detail: { message: 'Order placed! Taking you to Order History...' } })); } catch(e) {}
    try { router.push('/orders'); } catch(e) { /* fallback handled by existing redirect */ }
  }

  if (!open) return null;

  const grandTotal = cart.reduce((sum: number, item: any) => {
    const price = parseFloat((item.price || "").toString().replace(/[^0-9.]/g, "")) || 0;
    const qty = item.quantity || 1;
    return sum + price * qty;
  }, 0);

  return (
    <div className="fixed top-0 right-0 z-50 w-96 max-w-full h-full bg-white/95 rounded-l-2xl shadow-2xl border-l border-purple-300 flex flex-col overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 font-bold text-lg flex items-center justify-between">
        Cart
        <button aria-label="Close cart" onClick={onClose} className="text-white hover:text-gray-200 text-2xl">×</button>
      </div>
      <div className="flex-1 px-4 py-2 overflow-y-auto" style={{ maxHeight: 480 }}>
        {debugSnapshot && (
          <div className="mb-3 text-xs text-left text-gray-600 bg-yellow-50 border border-yellow-200 px-3 py-2 rounded">
            Debug snapshot: <pre className="whitespace-pre-wrap break-words">{debugSnapshot}</pre>
          </div>
        )}
        {cart.length === 0 ? (
          <div className="text-center text-gray-500 mt-16">Your cart is empty.</div>
        ) : (
          <ul className="space-y-4">
            {cart.map((item, i) => (
              <li key={i} className="flex items-center justify-between bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl px-4 py-3 shadow">
                <div>
                  <div className="font-bold text-purple-700">{item.name}</div>
                  <div className="text-sm text-gray-600">{item.price} × {item.quantity || 1}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => updateItem(item.name, -1)} className="px-2 py-1 bg-gray-200 rounded">−</button>
                  <div className="px-3 py-1 border rounded">{item.quantity || 1}</div>
                  <button onClick={() => updateItem(item.name, 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                  <button onClick={() => removeItem(i)} className="ml-3 text-pink-500 hover:text-red-600 font-bold">×</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="px-4 py-4 border-t border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-lg">Total:</span>
          <span className="font-bold text-purple-600 text-xl">{formatPrice(grandTotal)}</span>
        </div>
        <button onClick={clearCart} className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform mb-2">Clear Cart</button>
        <button onClick={handleCheckout} className="w-full px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:scale-105 transition-transform">Checkout</button>
      </div>
    </div>
  );
}
