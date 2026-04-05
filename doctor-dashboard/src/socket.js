import { io } from "socket.io-client";

export const socket = io("http://localhost:5000", {
  autoConnect: true,

  // 🔥 Better stability
  transports: ["websocket"],

  // 🔁 Auto reconnect
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,

  // ⏱️ Timeout
  timeout: 20000
});