import React, { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';
import { config } from './config.js';
import StatsPanel from './ui/StatsPanel.jsx';
import Controls from './ui/Controls.jsx';

class GameAreaLogic {
  constructor(pixiApp, config) {
    this.pixiApp = pixiApp;
    this.pixiStage = pixiApp.stage;
    this.config = config;
    this.shapes = [];
    this.listeners = {};

    this.pixiStage.removeChildren();
    this.setupCanvas();
  }

  render() {
    if (!this.pixiApp || !this.pixiApp.renderer) {
      return;
    }

    if (typeof this.pixiApp.render === 'function') {
      this.pixiApp.render();
    } else {
      this.pixiApp.renderer.render({ container: this.pixiStage });
    }
  }

  setupCanvas() {
    const background = new PIXI.Graphics();
    background.beginFill(0x1a1a2e);
    background.drawRect(0, 0, this.config.gameWidth, this.config.gameHeight);
    background.endFill();
    background.interactive = true;
    background.on('pointertap', (event) => {
      this.emit('click', event.global);
    });
    this.pixiStage.addChild(background);

    const maskShape = new PIXI.Graphics();
    maskShape.beginFill(0xffffff);
    maskShape.drawRect(0, 0, this.config.gameWidth, this.config.gameHeight);
    maskShape.endFill();
    maskShape.alpha = 0;
    maskShape.visible = true;

    this.shapesContainer = new PIXI.Container();
    this.pixiStage.addChild(maskShape);
    this.shapesContainer.mask = maskShape;
    this.pixiStage.addChild(this.shapesContainer);
  }

  addShape(shape) {
    shape.pixiObject.interactive = true;
    shape.pixiObject.cursor = 'pointer';
    shape.pixiObject.on('pointertap', (event) => {
      event.stopPropagation();
      this.emit('shape-click', shape);
    });

    this.shapes.push(shape);
    this.shapesContainer.addChild(shape.pixiObject);
  }

  removeShape(shape) {
    const index = this.shapes.indexOf(shape);
    if (index > -1) {
      this.shapes.splice(index, 1);
      this.shapesContainer.removeChild(shape.pixiObject);
      shape.destroy();
    }
  }

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  off(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback);
    }
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => callback(data));
    }
  }
}

const GameArea = ({ onReady, stats, spawnRate, gravity, onChangeSpawn, onChangeGravity, onInteractionStart, onInteractionEnd, isInteracting }) => {
  const containerRef = useRef(null);
  const pixiRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    containerRef.current.appendChild(canvas);
    canvasRef.current = canvas;

    const resolution = Math.min(window.devicePixelRatio || 1, config.devicePixelRatioLimit || 2);

    const app = new PIXI.Application();

    const initializePixi = async () => {
      try {
        await app.init({
          view: canvas,
          width: config.gameWidth,
          height: config.gameHeight,
          backgroundColor: 0x0f0f1e,
          resolution,
          autoDensity: true,
          antialias: true,
          preserveDrawingBuffer: true,
          forceCanvas: true,
        });

        if (containerRef.current) app.resizeTo = containerRef.current;

        pixiRef.current = app;
        const gameArea = new GameAreaLogic(app, config);
        if (onReady) onReady(gameArea);
      } catch (error) {
        console.error('Failed to initialize Pixi application:', error);
      }
    };

    initializePixi();

    return () => {
      if (pixiRef.current) {
        try {
          pixiRef.current.destroy(true, { children: true, texture: true, baseTexture: true });
        } catch (e) {
          // swallow errors during destroy
        }
        pixiRef.current = null;
      }
      if (canvasRef.current && canvasRef.current.parentElement) {
        canvasRef.current.parentElement.removeChild(canvasRef.current);
      }
    };
  }, [onReady]);

  return (
    <div className="game-area">
      <div className="game-overlay top-left">
        <StatsPanel stats={stats} />
      </div>
      <div className="game-overlay bottom-center">
        <Controls
          onChangeSpawn={onChangeSpawn}
          onChangeGravity={onChangeGravity}
          spawnRate={spawnRate}
          gravity={gravity}
          onInteractionStart={onInteractionStart}
          onInteractionEnd={onInteractionEnd}
          isInteracting={isInteracting}
        />
      </div>
      <div className="pixi-root" ref={containerRef} />
    </div>
  );
};

export default GameArea;
