// PRIME Gateway URL — configurable, defaults to local dev port
const GATEWAY_URL =
  process.env.NEXT_PUBLIC_PRIME_GATEWAY_URL || "http://localhost:3001";

// Send a command to PRIME
export async function sendCommand(input: string) {
  const res = await fetch(`${GATEWAY_URL}/command`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input }),
  });

  return res.json();
}


// Fetch PRIME status
export async function getPrimeStatus() {
  const res = await fetch(`${GATEWAY_URL}/status`);
  return res.json();
}


// Live PRIME logs (Server-Sent Events)
export function subscribeToPrimeLogs(onMessage: (msg: string) => void) {
  const evtSource = new EventSource(`${GATEWAY_URL}/logs`);

  evtSource.onmessage = (event) => {
    onMessage(event.data);
  };

  evtSource.onerror = (err) => {
    console.error("PRIME Log Stream Error:", err);
  };

  return () => evtSource.close();
}

