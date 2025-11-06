"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


const users = [
  { email: "user@aurora.com", password: "coffee" },
  { email: "ammu1234@gmail.com", password: "password123" },
  { email: "test@aurora.com", password: "testpass" }
];

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const [maskPersonal, setMaskPersonal] = useState(false);

  // Ensure no autofilled values are visible on mount (helps avoid exposing personal info
  // in screenshots). We also include hidden dummy fields in the form below to discourage
  // browser autofill where possible.
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('auroraUser') : null;
    if (stored) {
      // populate the email but mask it by default for privacy
      setEmail(stored);
      setMaskPersonal(true);
    } else {
      setEmail("");
    }
    setPassword("");
  }, []);

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem("auroraUser", email);
      router.push("/profile");
    } else {
      setError("Please enter both email and password.");
    }
  }

  function maskedEmail(value: string) {
    if (!value) return "";
    const parts = value.split("@");
    if (parts.length !== 2) return "*****";
    const [local, domain] = parts;
    if (local.length <= 2) return "**@" + domain;
    const visibleStart = local[0];
    const visibleEnd = local[local.length - 1];
    const middle = "*".repeat(Math.max(3, local.length - 2));
    return `${visibleStart}${middle}${visibleEnd}@${domain}`;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
      <form autoComplete="off" className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-500/30 w-full max-w-md" onSubmit={handleSignIn}>
        {/* Hidden dummy inputs to reduce browser autofill of real fields */}
        <input aria-hidden style={{ position: "absolute", left: -9999, top: "auto", width: 1, height: 1, overflow: "hidden" }} tabIndex={-1} name="username" autoComplete="username" />
        <input aria-hidden style={{ position: "absolute", left: -9999, top: "auto", width: 1, height: 1, overflow: "hidden" }} tabIndex={-1} name="new-password" autoComplete="new-password" />
        <h1 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">Sign In</h1>
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <label className="block text-white mb-2">Email</label>
            <button type="button" onClick={() => setMaskPersonal(v => !v)} className="text-sm text-pink-300 hover:text-pink-200">
              {maskPersonal ? "Unmask" : "Hide details"}
            </button>
          </div>
          <input
            type="email"
            name="email"
            autoComplete="off"
            value={maskPersonal ? maskedEmail(email) : email}
            onChange={e => {
              // only allow editing when not masked
              if (!maskPersonal) setEmail(e.target.value);
            }}
            readOnly={maskPersonal}
            placeholder="your@email.com"
            className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2">Password</label>
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />
        </div>
        {error && <div className="mb-4 text-pink-400 font-semibold">{error}</div>}
        <button type="submit" className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Sign In</button>
      </form>
    </div>
  );
}
