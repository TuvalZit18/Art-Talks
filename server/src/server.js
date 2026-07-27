// External imports
import { createServer } from "http";

// Internal imports
import app from "./app.js";
import { createChatServer } from "./ws/chatServer.js";

/**
 * Entry point for the Art Talks backend.
 * Creates a single HTTP server shared by Express (REST) and ws (WebSocket).
 */
const PORT = process.env.PORT || 4000;

const httpServer = createServer(app);

// ─── WebSocket ──────────────────────────────────────────────────
createChatServer(httpServer);

// ─── Start listening ────────────────────────────────────────────
httpServer.listen(PORT, () => {
  console.log(`Art Talks server running on http://localhost:${PORT}`);
});
