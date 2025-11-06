"use client";

import { useEffect, useState } from "react";

type OrderItem = {
  name: string;
  price: string;
};

type Order = {
  date: string;
  items: OrderItem[];
  total: number;
  timestamp: number;
};

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("auroraOrders");
      setOrders(stored ? JSON.parse(stored) : []);
    }
    function handleOrdersUpdated() {
      const stored = localStorage.getItem("auroraOrders");
      setOrders(stored ? JSON.parse(stored) : []);
    }
    // same-tab event
    window.addEventListener('auroraOrdersUpdated', handleOrdersUpdated as EventListener);
    // cross-tab storage event
    function handleStorage(e: StorageEvent) {
      if (e.key === 'auroraOrders') {
        handleOrdersUpdated();
      }
    }
    window.addEventListener('storage', handleStorage as EventListener);
    return () => {
      window.removeEventListener('auroraOrdersUpdated', handleOrdersUpdated as EventListener);
      window.removeEventListener('storage', handleStorage as EventListener);
    };
  }, []);

  function handleCancel(index: number) {
    const updated = [...orders];
    updated.splice(index, 1);
    setOrders(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("auroraOrders", JSON.stringify(updated));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-500/30">
        <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 flex items-center gap-2">
          <span>🧾</span> Order History
        </h1>
        {orders.length === 0 ? (
          <div className="text-center text-gray-300 mt-16">No previous orders found.</div>
        ) : (
          <ul className="space-y-6 mt-8">
            {orders.map((order: Order, i: number) => {
              const now = Date.now();
              const canCancel = order.timestamp && now - order.timestamp < 2 * 60 * 1000;
              return (
                <li key={i} className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl px-4 py-3 text-white font-semibold shadow-md flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Order #{i + 1}</span>
                    <span className="text-sm text-gray-200">{order.date}</span>
                  </div>
                  <ul className="ml-4 list-disc text-sm">
                    {order.items.map((item: OrderItem, j: number) => (
                      <li key={j}>{item.name} <span className="text-gray-200">({item.price})</span></li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center mt-2">
                    <div className="text-pink-200 font-bold">Total: ${order.total.toFixed(2)}</div>
                    {canCancel && (
                      <button onClick={() => handleCancel(i)} className="px-4 py-1 bg-red-500 text-white rounded-full font-semibold hover:bg-red-700 transition">Cancel Order</button>
                    )}
                  </div>
                  {canCancel && <div className="text-xs text-yellow-200 mt-1">You can cancel this order within 2 minutes of placing it.</div>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
