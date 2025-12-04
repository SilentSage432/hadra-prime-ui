"use client";

import { useEffect, useState } from "react";
import { connectPrimeStream } from "../../../lib/websocket";

export default function PrimeLogStream() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const ws = connectPrimeStream((msg) => {
      setLogs((prev) => [...prev, msg]);
    });
    return () => ws.close();
  }, []);

  return (
    <div className="rounded-xl bg-black/40 border border-white/10 p-4 font-mono text-sm max-h-48 overflow-y-auto">
      <div className="font-semibold mb-2 opacity-60">Live Stream</div>

      {logs.map((log, i) => (
        <div key={i} className="text-purple-400">
          {log}
        </div>
      ))}
    </div>
  );
}

