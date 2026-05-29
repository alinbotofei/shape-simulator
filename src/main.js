import App from './App.js';

const root = document.getElementById('game-root');
const statsRoot = document.getElementById('stats-panel');
const controlsRoot = document.getElementById('controls-root');

const app = new App({ root, statsRoot, controlsRoot });
app.start();
