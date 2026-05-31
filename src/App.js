import * as PIXI from 'pixi.js';
import { config } from './config.js';
import GameArea from './GameArea.js';
import ShapeManager from './ShapeManager.js';
import ShapeFactory from './ShapeFactory.js';
import StatsPanel from './ui/StatsPanel.js';
import ControlsPanel from './ui/ControlsPanel.js';

export default class App {
  constructor({ root, statsRoot, controlsRoot }) {
    this.root = root;
    this.statsRoot = statsRoot;
    this.controlsRoot = controlsRoot;

    this.pixi = null;
    this.gameArea = null;
    this.shapeManager = null;
    this.shapeFactory = null;
    this.statsPanel = null;
    this.controlsPanel = null;

    this.running = true;
  }

  async start() {
    await this.initPIXI();
    this.gameArea = new GameArea(this.pixi.stage, config);
    this.shapeFactory = new ShapeFactory();
    this.shapeManager = new ShapeManager(this.gameArea, this.shapeFactory, config);
    this.statsPanel = new StatsPanel(this.statsRoot);
    this.controlsPanel = new ControlsPanel(this.controlsRoot, this.shapeManager, config);

    this.gameArea.on('click', (point) => {
      this.shapeManager.spawnAt(point);
    });

    this.gameArea.on('shape-click', (shape) => {
      this.shapeManager.remove(shape);
    });

    this.pixi.ticker.add((ticker) => {
      if (!this.running) return;
      const dt = ticker.deltaTime / 60;
      this.shapeManager.update(dt);
      this.statsPanel.update(this.shapeManager.getStats());
    });

    window.addEventListener('resize', () => this.handleResize());
    document.addEventListener('visibilitychange', () => this.handleVisibility());
  }

  async initPIXI() {
    this.pixi = new PIXI.Application();
    await this.pixi.init({
      width: config.gameWidth,
      height: config.gameHeight,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, config.devicePixelRatioLimit),
      backgroundColor: 0x0f1219,
    });

    this.root.appendChild(this.pixi.canvas);
  }

  handleResize() {
    if (this.gameArea) {
      this.gameArea.handleResize();
    }
  }

  handleVisibility() {
    this.running = document.visibilityState === 'visible';
  }
}
