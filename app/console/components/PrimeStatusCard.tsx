"use client";

import { useEffect, useState } from "react";

export default function PrimeStatusCard() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    fetch("/prime/status")
      .then((res) => res.json())
      .then((data) => setStatus(data.status || "unknown"));
  }, []);

  return (
    <div className="rounded-xl bg-black/40 border border-white/10 p-4">
      <div className="text-lg font-semibold">PRIME Status</div>
      <div className="opacity-70 mt-1">{status}</div>
    </div>
  );
}

