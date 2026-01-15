// Automatic IP detection
const hostname = window.location.hostname;

export const API_URL = hostname === 'localhost' 
  ? 'http://localhost:5000/api/queue'
  : `http://192.168.29.62:5000/api/queue`;

export const SOCKET_URL = hostname === 'localhost'
  ? 'http://localhost:5000'
  : `http://192.168.29.62:5000`;