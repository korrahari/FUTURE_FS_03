"use client";
import { useState } from "react";
import Link from "next/link";

const mockUser = {
  name: "Alex Coffee",
  points: 1280,
  tier: "Gold",
  achievements: [
    { name: "First Order", icon: "🥇" },
    { name: "10 Coffees", icon: "☕" },
    { name: "Aurora Explorer", icon: "🌌" },
    { name: "Referral Bonus", icon: "🎁" },
    { name: "Early Bird", icon: "🌅" },
    { name: "Coffee Connoisseur", icon: "👑" }
  ],
  offers: [
    { name: "Free Drink", desc: "Redeem 1000 points for any signature drink." },
    { name: "Double Points Day", desc: "Earn double points on Fridays!" },
    { name: "Birthday Surprise", desc: "Get a free treat on your birthday!" },
    { name: "Exclusive Merch", desc: "Unlock limited edition Aurora Coffee merchandise." },
    { name: "VIP Event Access", desc: "Invitation to members-only tasting events." }
  ]
};

export default function RewardsDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-500/30">
        <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 flex items-center gap-2">
          <span>🎁</span> Rewards Dashboard
        </h1>
        <p className="mb-8 text-lg">Welcome, <span className="font-semibold">{mockUser.name}</span>! Track your points, achievements, and exclusive offers below.</p>
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl font-semibold flex items-center gap-2">Points <span>⭐</span></span>
            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">{mockUser.points}</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">Tier:</span>
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold flex items-center gap-2">{mockUser.tier} <span>🏅</span></span>
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">Achievements <span>🏆</span></h2>
          <div className="flex gap-4 flex-wrap">
            {mockUser.achievements.map((ach, i) => (
              <div key={i} className="flex flex-col items-center bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl p-4 shadow-lg">
                <span className="text-4xl mb-2">{ach.icon}</span>
                <span className="font-semibold">{ach.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">Exclusive Offers <span>🎟️</span></h2>
          <ul className="space-y-3">
            {mockUser.offers.map((offer, i) => (
              <li key={i} className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl px-4 py-3 text-white font-semibold shadow-md flex items-center gap-3">
                <span className="text-2xl">🎉</span>
                <div>
                  <span className="block text-lg">{offer.name}</span>
                  <span className="block text-sm font-normal">{offer.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 text-center">
          <Link href="/" className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
