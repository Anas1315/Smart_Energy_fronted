import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

/**
 * Socket.IO must connect directly to the backend server (port 3000),
 * NOT to the Vite dev server (port 5173).
 *
 * The original public/script.js uses `io()` with no args, which works
 * because the HTML is served from the same Express server. In the React
 * app, HTML is served by Vite on a different port, so we must explicitly
 * point to the backend.
 */
const BACKEND_URL = import.meta.env.VITE_API_URL || (
  window.location.port === '5173' 
    ? `http://${window.location.hostname}:3000` 
    : window.location.origin
);

export function getSocket(): Socket {
  if (!socket) {
    socket = io(BACKEND_URL, {
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: Infinity,
    });
  }
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
