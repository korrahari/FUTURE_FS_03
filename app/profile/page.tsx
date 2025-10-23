"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [user, setUser] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const router = useRouter();

  useEffect(() => {
    const email = typeof window !== "undefined" ? localStorage.getItem("auroraUser") : null;
    setUser(email);
    if (email) {
      const profile = localStorage.getItem(`profile_${email}`);
      if (profile) {
        const data = JSON.parse(profile);
        setName(data.name || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
      }
    }
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    localStorage.setItem(
      `profile_${user}`,
      JSON.stringify({ name, phone, address })
    );
    alert("Profile updated!");
    router.push("/");
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-500/30 w-full max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">Not signed in</h1>
          <p>Please sign in to edit your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">
      <form className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-500/30 w-full max-w-md" onSubmit={handleSave}>
        <h1 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">Edit Profile</h1>
        <div className="mb-4">
          <label className="block text-white mb-2">Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400" required />
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2">Phone</label>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400" required />
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2">Address</label>
          <textarea value={address} onChange={e => setAddress(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400" required />
        </div>
        <button type="submit" className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Save</button>
      </form>
    </div>
  );
}
