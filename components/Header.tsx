
"use client";

import { useState, useEffect } from 'react';

function getCartCount() {
  if (typeof window === 'undefined') return 0;
  const stored = localStorage.getItem('auroraCart');
  return stored ? JSON.parse(stored).length : 0;
}
import Link from 'next/link';

export default function Header() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<string|null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);


  useEffect(() => {
    setUser(typeof window !== 'undefined' ? localStorage.getItem('auroraUser') : null);
    setCartCount(getCartCount());
    // Listen for cart changes
    function handleStorage() {
      setCartCount(getCartCount());
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);


  function handleSignOut() {
    localStorage.removeItem('auroraUser');
    setUser(null);
    window.location.reload();
  }

  // Cart modal logic
  function getCartItems() {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('auroraCart');
    return stored ? JSON.parse(stored) : [];
  }


  function handleCheckout() {
    const items: { name: string; price: string }[] = getCartItems();
    if (items.length === 0) return;
    const total = items.reduce((sum: number, item: { price: string }) => sum + parseFloat(item.price.replace('$', '')), 0);
    const order = {
      date: new Date().toLocaleString(),
      items,
      total,
      timestamp: Date.now()
    };
    const storedOrders = localStorage.getItem('auroraOrders');
    const orders = storedOrders ? JSON.parse(storedOrders) : [];
    orders.push(order);
    localStorage.setItem('auroraOrders', JSON.stringify(orders));
    localStorage.removeItem('auroraCart');
    setCartCount(0);
    setCartOpen(false);
    alert('Order placed! You can view it in your Order History.');
  }

  function handleClearCart() {
    localStorage.removeItem('auroraCart');
    setCartCount(0);
    setCartOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900/95 via-indigo-900/95 to-blue-900/95 backdrop-blur-md border-b border-purple-500/20">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full blur opacity-30 group-hover:opacity-60 transition-opacity"></div>
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
              Aurora Coffee Co.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#menu" className="text-gray-200 hover:text-pink-400 transition-colors">Menu</Link>
            <Link href="#about" className="text-gray-200 hover:text-purple-400 transition-colors">About</Link>
            <Link href="/rewards" className="text-blue-400 hover:text-pink-400 font-bold transition-colors">Rewards</Link>
            <Link href="/locations" className="text-blue-400 hover:text-purple-400 font-bold transition-colors">Store Locator</Link>
            <button
              className="relative px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105"
              onClick={() => setCartOpen(true)}
            >
              Order Now
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full px-2 py-0.5 font-bold border-2 border-white">{cartCount}</span>
              )}
            </button>
            <Link href="/orders" className="ml-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-semibold hover:scale-105 transition-transform">Order History</Link>

            {/* Cart Modal */}
            {cartOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative">
                  <button onClick={() => setCartOpen(false)} className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-pink-500">×</button>
                  <h2 className="text-2xl font-bold mb-4 text-gradient bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Your Cart</h2>
                  {getCartItems().length === 0 ? (
                    <div className="text-gray-500 text-center">Your cart is empty.</div>
                  ) : (
                    <ul className="mb-4 divide-y divide-gray-200">
                      {getCartItems().map((item: any, i: number) => (
                        <li key={i} className="py-2 flex justify-between items-center">
                          <span className="font-semibold">{item.name}</span>
                          <span className="text-purple-600 font-bold">{item.price}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex justify-between items-center mt-6">
                    <button onClick={handleClearCart} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full font-semibold hover:bg-pink-100">Clear Cart</button>
                    <button onClick={handleCheckout} className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Checkout</button>
                  </div>
                </div>
              </div>
            )}
            {user ? (
              <>
                <span className="ml-4 px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold">{user}</span>
                <Link href="/profile" className="ml-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Edit Profile</Link>
                <button onClick={handleSignOut} className="ml-2 px-4 py-2 bg-gray-800 text-white rounded-full font-semibold hover:bg-pink-500 transition-colors">Sign Out</button>
              </>
            ) : (
              <Link href="/signin" className="ml-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Sign In</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link href="#menu" className="block text-gray-200 hover:text-pink-400 transition-colors">Menu</Link>
            <Link href="#about" className="block text-gray-200 hover:text-purple-400 transition-colors">About</Link>
            <Link href="/rewards" className="block text-blue-400 hover:text-pink-400 font-bold transition-colors">Rewards</Link>
            <Link href="/locations" className="block text-blue-400 hover:text-purple-400 font-bold transition-colors">Store Locator</Link>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300">
              Order Now
            </button>
            {user ? (
              <>
                <span className="block mt-2 px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold">{user}</span>
                <Link href="/profile" className="block mt-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Edit Profile</Link>
                <Link href="/orders" className="block mt-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-semibold hover:scale-105 transition-transform">Order History</Link>
                <button onClick={handleSignOut} className="w-full mt-2 px-4 py-2 bg-gray-800 text-white rounded-full font-semibold hover:bg-pink-500 transition-colors">Sign Out</button>
              </>
            ) : (
              <Link href="/signin" className="block mt-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Sign In</Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
