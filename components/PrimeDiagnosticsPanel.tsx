"use client";

import { getPrimeStatus } from "@/lib/primeClient";
import { useEffect, useState } from "react";

export default function PrimeDiagnosticsPanel() {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    getPrimeStatus().then(setStatus);
  }, []);

  return (
    <div className="p-6 rounded-xl bg-black/30 border border-white/10 shadow-xl backdrop-blur-md space-y-4">
      <h2 className="text-xl font-semibold">System Diagnostics</h2>

      {status ? (
        <pre className="text-sm font-mono opacity-80">
{JSON.stringify(status, null, 2)}
        </pre>
      ) : (
        <p className="opacity-60 text-sm">Collecting diagnostics…</p>
      )}
    </div>
  );
}

