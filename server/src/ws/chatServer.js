// External imports
import { WebSocketServer } from "ws";

/**
 * In-memory map of chat rooms.
 * Key: pictureId (string), Value: Set of connected WebSocket clients.
 */
const rooms = new Map();

/**
 * In-memory map of chat history per room.
 * Key: pictureId (string), Value: Array of message objects.
 */
const history = new Map();

/**
 * Adds a client to the room for the given pictureId.
 * Creates the room if it doesn't exist yet.
 */
function joinRoom(pictureId, ws) {
  if (!rooms.has(pictureId)) {
    rooms.set(pictureId, new Set());
  }
  rooms.get(pictureId).add(ws);
}

/**
 * Removes a client from its room, cleaning up empty rooms.
 * Room history is kept even after the room empties out.
 */
function leaveRoom(pictureId, ws) {
  const room = rooms.get(pictureId);
  if (!room) return;

  room.delete(ws);
  if (room.size === 0) {
    rooms.delete(pictureId);
  }
}

/**
 * Appends a message to a room's history.
 */
function addToHistory(pictureId, message) {
  if (!history.has(pictureId)) {
    history.set(pictureId, []);
  }
  history.get(pictureId).push(message);
}

/**
 * Broadcasts a message to every client in a room except the sender.
 */
function broadcast(pictureId, message, sender) {
  const room = rooms.get(pictureId);
  if (!room) return;

  for (const client of room) {
    if (client !== sender && client.readyState === client.OPEN) {
      client.send(JSON.stringify(message));
    }
  }
}

// ─── Server setup ──────────────────────────────────────────────
/**
 * Attaches a WebSocket server to the given HTTP server.
 * Expected incoming message shape:
 *   { type: "join", pictureId }
 *   { type: "message", pictureId, author, text }
 */
export function createChatServer(httpServer) {
  const wss = new WebSocketServer({ server: httpServer });

  wss.on("connection", (ws) => {
    ws.pictureId = null;

    ws.on("message", (raw) => {
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        return;
      }

      if (data.type === "join") {
        ws.pictureId = String(data.pictureId);
        joinRoom(ws.pictureId, ws);

        const roomHistory = history.get(ws.pictureId) || [];
        ws.send(JSON.stringify({ type: "history", messages: roomHistory }));
        return;
      }

      if (data.type === "message" && ws.pictureId) {
        const chatMessage = {
          type: "message",
          pictureId: ws.pictureId,
          author: data.author || "Anonymous",
          text: data.text,
          timestamp: Date.now(),
        };
        addToHistory(ws.pictureId, chatMessage);
        broadcast(ws.pictureId, chatMessage, ws);
      }
    });

    ws.on("close", () => {
      if (ws.pictureId) {
        leaveRoom(ws.pictureId, ws);
      }
    });
  });

  return wss;
}
