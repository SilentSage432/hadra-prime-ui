"use client";

import { useEffect, useState } from "react";
import { getPrimeStatus } from "@/lib/primeClient";

export default function PrimeStatusStrip() {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    getPrimeStatus().then(setStatus);

    const interval = setInterval(() => {
      getPrimeStatus().then(setStatus);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-2 px-4 bg-black/40 border-b border-white/10 text-sm flex justify-between items-center">
      <span className="font-semibold tracking-wide text-purple-300">
        HADRA-PRIME
      </span>

      {status ? (
        <span className="opacity-80 font-mono">
          load: {status.cognitiveLoad} | uptime: {status.uptime.toFixed(0)}s
        </span>
      ) : (
        <span className="opacity-60">Loading status…</span>
      )}
    </div>
  );
}

