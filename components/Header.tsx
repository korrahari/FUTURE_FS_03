
"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Cart from './Cart';

function getCartCount() {
  if (typeof window === 'undefined') return 0;
  const stored = localStorage.getItem('auroraCart');
  if (!stored) return 0;
  try {
    const cart = JSON.parse(stored);
    return cart.reduce((sum: number, it: any) => sum + (it.quantity || 1), 0);
  } catch (e) {
    return 0;
  }
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const firstProfileItemRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const ordersProfileItemRef = useRef<HTMLAnchorElement | null>(null);
  const signOutProfileItemRef = useRef<HTMLButtonElement | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('auroraUser') : null;
    setUser(storedUser);
    if (storedUser) {
      try {
        const prof = localStorage.getItem(`profile_${storedUser}`);
        if (prof) {
          const parsed = JSON.parse(prof);
          if (parsed && parsed.name) setDisplayName(parsed.name);
        }
      } catch (e) {
        // ignore
      }
    }
    setCartCount(getCartCount());

    function handleStorage() {
      setCartCount(getCartCount());
      const u = localStorage.getItem('auroraUser');
      setUser(u);
      if (u) {
        try {
          const prof = localStorage.getItem(`profile_${u}`);
          if (prof) {
            const parsed = JSON.parse(prof);
            setDisplayName(parsed && parsed.name ? parsed.name : null);
          } else {
            setDisplayName(null);
          }
        } catch (e) {
          setDisplayName(null);
        }
      } else {
        setDisplayName(null);
      }
    }

    function handleCartUpdated() {
      setCartCount(getCartCount());
    }

    function handleCartOpen() {
      setCartOpen(true);
    }

    window.addEventListener('storage', handleStorage);
    window.addEventListener('auroraCartUpdated', handleCartUpdated as EventListener);
    window.addEventListener('auroraCartOpen', handleCartOpen as EventListener);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('auroraCartUpdated', handleCartUpdated as EventListener);
      window.removeEventListener('auroraCartOpen', handleCartOpen as EventListener);
    };
  }, []);

  // close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (profileOpen) {
      setTimeout(() => {
        try {
          if (firstProfileItemRef.current) (firstProfileItemRef.current as HTMLElement).focus();
        } catch (e) {}
      }, 0);
    }
  }, [profileOpen]);

  function maskEmail(e: string | null) {
    if (!e) return '';
    const parts = e.split('@');
    if (parts.length !== 2) return '***';
    const [local, domain] = parts;
    if (local.length <= 2) return `**@${domain}`;
    return `${local[0]}***${local[local.length - 1]}@${domain}`;
  }

  function getInitials(nameOrEmail: string | null) {
    if (!nameOrEmail) return '';
    const source = displayName || nameOrEmail;
    const parts = source.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    const local = source.split('@')[0] || source;
    return (local.slice(0, 2)).toUpperCase();
  }

  function handleSignOut() {
    localStorage.removeItem('auroraUser');
    setUser(null);
    window.location.reload();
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

            <Cart open={cartOpen} onClose={() => setCartOpen(false)} onCartChange={() => setCartCount(getCartCount())} />
            {user ? (
              <div className="ml-4 relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(v => !v)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProfileOpen(v => !v); }
                    if (e.key === 'Escape') setProfileOpen(false);
                  }}
                  className="flex items-center space-x-3 px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-95"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">{getInitials(user)}</div>
                  <span>{`Welcome${displayName ? `, ${displayName}` : `, ${maskEmail(user)}`}`}</span>
                  <svg className={`w-4 h-4 transition-transform ${profileOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
                </button>

                {profileOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50 transition transform duration-150 ease-out origin-top-right scale-100 opacity-100"
                    role="menu"
                    aria-orientation="vertical"
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        if (ordersProfileItemRef.current) (ordersProfileItemRef.current as HTMLElement).focus();
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (firstProfileItemRef.current) (firstProfileItemRef.current as HTMLElement).focus();
                      } else if (e.key === 'Escape') {
                        setProfileOpen(false);
                      }
                    }}
                  >
                    <button ref={firstProfileItemRef as any} onClick={() => { setProfileOpen(false); router.push('/profile'); }} className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100" role="menuitem">Edit Profile</button>
                    <button ref={ordersProfileItemRef as any} onClick={() => { setProfileOpen(false); router.push('/orders'); }} className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100" role="menuitem">Order History</button>
                    <button ref={signOutProfileItemRef as any} onClick={() => { setProfileOpen(false); handleSignOut(); }} className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100" role="menuitem">Sign Out</button>
                  </div>
                )}
              </div>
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
            <button onClick={() => setCartOpen(true)} className="w-full px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300">
              Order Now
            </button>
            {user ? (
              <div className="block mt-2" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(v => !v)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProfileOpen(v => !v); }
                    if (e.key === 'Escape') setProfileOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">{getInitials(user)}</div>
                    <span>{`Welcome${displayName ? `, ${displayName}` : `, ${maskEmail(user)}`}`}</span>
                  </div>
                  <svg className={`w-4 h-4 ml-2 transition-transform ${profileOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
                </button>
                {profileOpen && (
                  <div className="mt-2 space-y-2" role="menu" aria-orientation="vertical" onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      if (ordersProfileItemRef.current) (ordersProfileItemRef.current as HTMLElement).focus();
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      if (firstProfileItemRef.current) (firstProfileItemRef.current as HTMLElement).focus();
                    } else if (e.key === 'Escape') {
                      setProfileOpen(false);
                    }
                  }}>
                    <button ref={firstProfileItemRef as any} onClick={() => { setProfileOpen(false); router.push('/profile'); }} className="w-full px-4 py-2 bg-blue-500 text-white rounded-full font-semibold" role="menuitem">Edit Profile</button>
                    <button ref={ordersProfileItemRef as any} onClick={() => { setProfileOpen(false); router.push('/orders'); }} className="w-full px-4 py-2 bg-purple-500 text-white rounded-full font-semibold" role="menuitem">Order History</button>
                    <button ref={signOutProfileItemRef as any} onClick={() => { setProfileOpen(false); handleSignOut(); }} className="w-full px-4 py-2 bg-gray-800 text-white rounded-full font-semibold" role="menuitem">Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/signin" className="block mt-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform">Sign In</Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
 
