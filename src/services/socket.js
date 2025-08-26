import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:9013';

let socket;

export function getSocket() {
  if (!socket) {
    socket = io(URL, {
      transports: ['polling'],
      autoConnect: true,
    });
  }
  return socket;
}

export function on(event, callback) {
  const s = getSocket();
  s.on(event, callback);
  return () => s.off(event, callback);
}

export function emit(event, payload) {
  getSocket().emit(event, payload);
}

export function connect() {
  getSocket().connect();
}

export function disconnect() {
  if (socket) socket.disconnect();
}	