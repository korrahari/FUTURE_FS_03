"use client";
import { useState, useRef, useEffect } from "react";

const initialMessages = [
  {
    sender: "bot",
    text: "👋 Hi! I’m Aurora, your AI barista. Ask me about our menu, rewards, or get a drink recommendation!"
  }
];

const botResponses = [
  {
    keywords: ["recommend", "suggest", "drink", "coffee"],
    text: "\u2615 I recommend our Aurora Dream Latte or Quantum Espresso! Would you like to know more?"
  },
  {
    keywords: ["menu", "products", "drinks"],
    text: "Our menu features AI-crafted drinks like Aurora Dream Latte, Quantum Espresso, and Nebula Cold Brew."
  },
  {
    keywords: ["rewards", "points", "dashboard"],
    text: "You can earn points with every purchase and unlock exclusive drinks! Check out our Rewards Dashboard."
  },
  {
    keywords: ["location", "store", "near", "branch", "city", "find"],
    text: "We have locations in India (Delhi, Mumbai, Hyderabad, Tamil Nadu, Bengaluru, Pune, Kolkata, Kochi), as well as NYC, SF, London, Paris, Tokyo, and Sydney. See the Store Locator for details."
  },
  {
    keywords: ["order history", "orders", "my orders", "previous order", "past order", "history"],
    text: "You can view your previous orders in the Order History section. Click 'Order History' in the menu after signing in."
  },
  {
    keywords: ["profile", "user details", "my details", "edit profile", "account"],
    text: "You can view and edit your user details in the Edit Profile section. Click 'Edit Profile' in the menu after signing in."
  },
  {
    keywords: ["what did i order", "my order details", "order details", "what have i ordered", "show my orders"],
    text: "You can see all your past orders, including what you ordered, in the Order History section. Click 'Order History' in the menu."
  },
  {
    keywords: ["cancelled order", "canceled order", "order i cancelled", "order i canceled", "cancelled", "canceled"],
    text: "If you cancel an order within 2 minutes, it will be removed from your Order History. Only active orders are shown."
  },
  {
    keywords: ["hello", "hi", "hey"],
    text: "Hello! How can I help you today?"
  }
];

function getBotResponse(userText: string) {
  const lower = userText.toLowerCase();
  for (const resp of botResponses) {
    if (resp.keywords.some((kw) => lower.includes(kw))) {
      return resp.text;
    }
  }
  return "I'm here to help! Ask me about our menu, rewards, or locations.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  function sendMessage() {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setTimeout(() => {
      setMessages((msgs) => [
        ...msgs,
        { sender: "bot", text: getBotResponse(input) }
      ]);
    }, 700);
    setInput("");
  }

  return (
    <div>
      {/* Floating Chat Button */}
      <button
        aria-label="Open chat"
        className="fixed bottom-8 right-8 z-50 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-full shadow-lg p-4 hover:scale-110 transition-transform"
        onClick={() => setOpen((o) => !o)}
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.8l-4 1 1-4A8.96 8.96 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-8 z-50 w-80 max-w-xs bg-white/95 rounded-2xl shadow-2xl border border-purple-300 flex flex-col overflow-hidden animate-fade-in">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 font-bold text-lg flex items-center justify-between">
            Aurora Chatbot
            <button aria-label="Close chat" onClick={() => setOpen(false)} className="text-white hover:text-gray-200">
              ×
            </button>
          </div>
          <div className="flex-1 px-4 py-2 overflow-y-auto" style={{ maxHeight: 320 }}>
            {messages.map((msg, i) => (
              <div key={i} className={`mb-2 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-xl text-sm max-w-[80%] ${msg.sender === "user" ? "bg-purple-100 text-purple-900" : "bg-gradient-to-r from-pink-400 to-purple-400 text-white"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <form
            className="flex items-center border-t border-gray-200 bg-white px-2 py-2"
            onSubmit={e => { e.preventDefault(); sendMessage(); }}
          >
            <input
              type="text"
              className="flex-1 px-3 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              aria-label="Type your message"
            />
            <button
              type="submit"
              className="ml-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
