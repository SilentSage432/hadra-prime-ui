"use client";

import { useEffect, useState } from "react";
import {
  sendCommand,
  subscribeToPrimeLogs,
  getPrimeStatus,
} from "@/lib/primeClient";

import PrimeStatusStrip from "@/components/PrimeStatusStrip";
import PrimeDiagnosticsPanel from "@/components/PrimeDiagnosticsPanel";

export default function ConsolePage() {
  const [command, setCommand] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [status, setStatus] = useState<any>(null);

  // Subscribe to PRIME logs on mount
  useEffect(() => {
    const unsubscribe = subscribeToPrimeLogs((msg) => {
      setLogs((prev) => [...prev, msg]);
    });
    return () => unsubscribe();
  }, []);


  // Fetch status on load
  useEffect(() => {
    getPrimeStatus().then(setStatus);
  }, []);


  async function handleSend() {
    if (!command.trim()) return;
    const result = await sendCommand(command);
    setLogs((prev) => [...prev, `> ${command}`, JSON.stringify(result)]);
    setCommand("");
  }

  return (
    <div className="space-y-6">

      {/* ALWAYS-ON SYSTEM STATUS STRIP */}
      <PrimeStatusStrip />

      <div className="p-8 space-y-6">

        {/* PRIME DIAGNOSTICS */}
        <PrimeDiagnosticsPanel />


        {/* PRIME LOG STREAM */}
        <div className="p-4 rounded-lg bg-black/30 border border-white/10 shadow-xl h-80 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-2">Live PRIME Log Stream</h2>
          <div className="space-y-1 font-mono text-sm">
            {logs.map((log, i) => (
              <div key={i} className="opacity-80">{log}</div>
            ))}
          </div>
        </div>


        {/* COMMAND INPUT */}
        <div className="p-4 rounded-lg bg-black/30 border border-white/10 shadow-xl space-y-3">
          <h2 className="text-xl font-semibold">Send Command</h2>

          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="w-full p-2 rounded bg-black/50 border border-white/10"
            placeholder="Enter PRIME command…"
          />

          <button
            onClick={handleSend}
            className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 transition"
          >
            Execute
          </button>
        </div>

      </div>
    </div>
  );
}

