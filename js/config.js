// API Configuration
const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:8080/api'
    : 'https://peer-review-backend-production.up.railway.app/api';

const WS_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'ws://localhost:8080/ws'
    : 'wss://peer-review-backend-production.up.railway.app/ws';

// App-wide constants
const ROLES = { ADMIN: 'ADMIN', STUDENT: 'STUDENT' };
const STATUS = { PENDING: 'PENDING', APPROVED: 'APPROVED', REJECTED: 'REJECTED' };
