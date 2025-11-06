'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Signature');

  const categories = ['Signature', 'Hot Coffee', 'Iced', 'Tea', 'Refreshers'];

  const products = {
    Signature: [
      {
        name: "Aurora Dream Latte",
        description: "AI-crafted blend with lavender, vanilla, and oat milk",
        price: "$6.95",
  image: "☕",
        gradient: "from-pink-500 to-purple-500"
      },
      {
        name: "Quantum Espresso",
        description: "Triple-shot espresso with molecular foam",
        price: "$5.95",
  image: "☕",
        gradient: "from-purple-500 to-indigo-500"
      },
      {
        name: "Cyber Mocha",
        description: "Dark chocolate, espresso, and neural-enhanced cream",
        price: "$7.45",
  image: "☕",
        gradient: "from-indigo-500 to-blue-500"
      },
      {
        name: "Nebula Cold Brew",
        description: "24-hour cold brew with cosmic flavor infusion",
        price: "$6.25",
  image: "☕",
        gradient: "from-blue-500 to-cyan-500"
      },
      {
        name: "Starlight Cappuccino",
        description: "Classic cappuccino with a hint of cinnamon and star anise",
        price: "$6.50",
  image: "☕",
        gradient: "from-pink-400 to-indigo-400"
      },
      {
        name: "Galactic Flat White",
        description: "Smooth espresso and steamed milk, finished with galaxy dust",
        price: "$6.75",
  image: "☕",
        gradient: "from-purple-400 to-blue-400"
      }
    ],
    'Hot Coffee': [
      {
        name: "Classic Americano",
        description: "Espresso shots with hot water",
        price: "$4.25",
        image: "☕",
        gradient: "from-orange-500 to-red-500"
      },
      {
        name: "Caramel Macchiato",
        description: "Espresso, vanilla, steamed milk, caramel drizzle",
        price: "$5.75",
        image: "☕",
        gradient: "from-amber-500 to-orange-500"
      },
      {
        name: "Hazelnut Latte",
        description: "Rich espresso, steamed milk, and hazelnut syrup",
        price: "$5.95",
        image: "☕",
        gradient: "from-yellow-500 to-orange-500"
      },
      {
        name: "Mocha Deluxe",
        description: "Espresso, chocolate, and whipped cream",
        price: "$6.25",
        image: "☕",
        gradient: "from-red-500 to-pink-500"
      }
    ],
    'Iced': [
      {
        name: "Aurora Iced Latte",
        description: "Chilled espresso, oat milk, and vanilla over ice",
        price: "$6.25",
        image: "🧊",
        gradient: "from-blue-400 to-cyan-400"
      },
      {
        name: "Cosmic Cold Brew",
        description: "Cold brew coffee with cosmic berry infusion",
        price: "$6.50",
        image: "🧊",
        gradient: "from-cyan-400 to-blue-500"
      },
      {
        name: "Stellar Iced Americano",
        description: "Espresso and water over ice, with a twist of lime",
        price: "$5.50",
        image: "🧊",
        gradient: "from-blue-500 to-indigo-500"
      }
    ],
    'Tea': [
      {
        name: "Celestial Chai",
        description: "Spiced chai tea with steamed milk",
        price: "$5.75",
        image: "🍵",
        gradient: "from-yellow-400 to-orange-400"
      },
      {
        name: "Zen Matcha",
        description: "Japanese matcha green tea latte",
        price: "$6.25",
        image: "🍵",
        gradient: "from-green-400 to-teal-400"
      },
      {
        name: "Milky Way Earl Grey",
        description: "Earl Grey tea with vanilla and steamed milk",
        price: "$5.95",
        image: "🍵",
        gradient: "from-gray-400 to-blue-400"
      }
    ],
    'Refreshers': [
      {
        name: "Aurora Berry Refresher",
        description: "Mixed berries, sparkling water, and mint",
        price: "$5.25",
        image: "🥤",
        gradient: "from-pink-400 to-blue-400"
      },
      {
        name: "Solar Citrus Fizz",
        description: "Citrus blend, soda, and a splash of lime",
        price: "$5.50",
        image: "🥤",
        gradient: "from-yellow-400 to-orange-400"
      },
      {
        name: "Galaxy Green Refresher",
        description: "Green apple, cucumber, and sparkling water",
        price: "$5.75",
        image: "🥤",
        gradient: "from-green-400 to-cyan-400"
      }
    ]
  };

  // Add to Cart logic
  const [addedMsg, setAddedMsg] = useState<string | null>(null);

  function handleAddToCart(product: { name: string; price: string }) {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('auroraCart');
    const cart = stored ? JSON.parse(stored) : [];
    // If item already exists, increment quantity
    const existing = cart.find((it: any) => it.name === product.name);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ name: product.name, price: product.price, quantity: 1 });
    }
    localStorage.setItem('auroraCart', JSON.stringify(cart));
    // Notify same-tab listeners that the cart changed (storage events don't fire in the same tab)
    try {
      window.dispatchEvent(new CustomEvent('auroraCartUpdated'));
        window.dispatchEvent(new CustomEvent('auroraCartOpen'));
    } catch (e) {
      // ignore in non-browser contexts
    }
    setAddedMsg(`${product.name} added to cart!`);
    setTimeout(() => setAddedMsg(null), 1500);
  }

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
              Signature Menu
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Each drink is crafted with AI precision and artisanal quality
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/50'
                  : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {addedMsg && (
          <div className="mb-6 text-center">
            <span className="inline-block px-4 py-2 bg-green-500 text-white rounded-full shadow-lg animate-fade-in">{addedMsg}</span>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(products[activeCategory as keyof typeof products] || products.Signature).map((product, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className={`h-48 bg-gradient-to-br ${product.gradient} flex items-center justify-center text-6xl transform group-hover:scale-110 transition-transform duration-300`}>
                {product.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                    {product.price}
                  </span>
                  <button
                    className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
