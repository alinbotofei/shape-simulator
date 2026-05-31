import React, { useEffect, useRef, useState } from 'react';
import GameArea from './GameArea.jsx';
import ShapeManager from './ShapeManager.js';
import ShapeFactory from './ShapeFactory.js';
import { config } from './config.js';
import './styles.css';

export default function App() {
  const [gameArea, setGameArea] = useState(null);
  const [stats, setStats] = useState({ count: 0, area: 0 });
  const shapeManagerRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (!gameArea) return;

    const shapeFactory = new ShapeFactory();
    const shapeManager = new ShapeManager(gameArea, shapeFactory, config);
    shapeManagerRef.current = shapeManager;

    const updateStats = () => {
      setStats(shapeManager.getStats());
    };

    const handleCanvasClick = (point) => {
      shapeManager.spawnAt(point);
      updateStats();
    };

    const handleShapeClick = (shape) => {
      shapeManager.remove(shape);
      updateStats();
    };

    gameArea.on('click', handleCanvasClick);
    gameArea.on('shape-click', handleShapeClick);

    let lastTime = performance.now();
    let frameId = 0;

    const loop = (time) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;

      shapeManager.update(deltaTime);
      if (typeof gameArea.render === 'function') {
        gameArea.render();
      }
      updateStats();
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      gameArea.off('click', handleCanvasClick);
      gameArea.off('shape-click', handleShapeClick);
    };
  }, [gameArea]);

  const [spawnRateState, setSpawnRateState] = useState(config.spawnRate);
  const [gravityState, setGravityState] = useState(config.gravity);

  const handleChangeSpawn = (value) => {
    setSpawnRateState(value);
    if (shapeManagerRef.current) shapeManagerRef.current.setSpawnRate(value);
  };

  const handleChangeGravity = (value) => {
    setGravityState(value);
    if (shapeManagerRef.current) shapeManagerRef.current.setGravity(value);
  };

  const handleInteractionStart = () => {
    setIsInteracting(true);
    if (shapeManagerRef.current) shapeManagerRef.current.setPaused(true);
  };

  const handleInteractionEnd = () => {
    setIsInteracting(false);
    if (shapeManagerRef.current) shapeManagerRef.current.setPaused(false);
  };

  return (
    <div className="app">
      <GameArea
        onReady={setGameArea}
        stats={stats}
        spawnRate={spawnRateState}
        gravity={gravityState}
        onChangeSpawn={handleChangeSpawn}
        onChangeGravity={handleChangeGravity}
        onInteractionStart={handleInteractionStart}
        onInteractionEnd={handleInteractionEnd}
        isInteracting={isInteracting}
      />
    </div>
  );
}
