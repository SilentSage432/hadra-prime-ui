export function connectPrimeStream(onMessage) {
  const ws = new WebSocket("ws://localhost:7077/ws/prime");

  ws.onmessage = (event) => {
    onMessage(event.data);
  };

  return ws;
}

