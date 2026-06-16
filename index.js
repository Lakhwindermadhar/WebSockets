const WebSocket = require('ws');

// Create a WebSocket server on port 8080
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('🔌 Client connected');

  // Send welcome message
  ws.send('👋 Welcome to WebSocket server!');

  // Handle incoming messages
  ws.on('message', (data) => {
    // Convert Buffer to string safely
    const msg = typeof data === 'string' ? data : data.toString('utf8');
    console.log('📩 Received:', msg);

    // Echo the message back to the client
    ws.send(`Echo: ${msg}`);
  });

  // Handle client disconnection
  ws.on('close', () => {
    console.log('❌ Client disconnected');
  });

  // Optional: Handle errors
  ws.on('error', (err) => {
    console.error('❗ WebSocket error:', err.message);
  });
});

console.log('✅ WebSocket server is running at ws://localhost:8080');
