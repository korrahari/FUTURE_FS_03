"use client";

import { useEffect, useState } from "react";

export default function Toast() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    function onToast(e: any) {
      const m = e?.detail?.message || e?.detail || String(e?.detail || '');
      setMsg(m);
      setTimeout(() => setMsg(null), 3000);
    }
    window.addEventListener('auroraToast', onToast as EventListener);
    return () => window.removeEventListener('auroraToast', onToast as EventListener);
  }, []);

  if (!msg) return null;

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className="bg-black/85 text-white px-4 py-2 rounded-xl shadow-lg max-w-sm">
        {msg}
      </div>
    </div>
  );
}
