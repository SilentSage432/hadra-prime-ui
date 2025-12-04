export async function sendPrimeCommand(cmd) {
  const res = await fetch("/prime/input", {
    method: "POST",
    body: JSON.stringify({ cmd }),
    headers: { "Content-Type": "application/json" }
  });

  return res.json();
}

