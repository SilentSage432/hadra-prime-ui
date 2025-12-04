"use client";

import { useState } from "react";
import { sendPrimeCommand } from "../../../lib/api";

export default function PrimeTerminal() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await sendPrimeCommand(input);
    setOutput((prev) => [...prev, `> ${input}`, JSON.stringify(res)]);
    setInput("");
  };

  return (
    <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-sm">
      <div className="max-h-48 overflow-y-auto space-y-1 mb-3">
        {output.map((line, i) => (
          <div key={i} className="text-green-400">{line}</div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          className="flex-1 bg-black/60 border border-white/20 rounded px-3 py-2 outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Send command to HADRA-PRIME..."
        />
        <button className="bg-green-600 px-4 py-2 rounded">Send</button>
      </form>
    </div>
  );
}

