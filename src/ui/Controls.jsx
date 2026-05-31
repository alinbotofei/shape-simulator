import React from 'react';

export default function Controls({ onChangeSpawn, onChangeGravity, spawnRate, gravity, onInteractionStart, onInteractionEnd, isInteracting }) {
  return (
    <div className="controls">
      <div className="control-group">
        <button
          onClick={() => {
            onChangeSpawn(Math.max(0, spawnRate - 0.5));
            if (onInteractionStart) onInteractionStart();
            setTimeout(() => { if (onInteractionEnd) onInteractionEnd(); }, 300);
          }}
        >
          -
        </button>
        <span>Spawn/sec: {spawnRate}</span>
        <button
          onClick={() => {
            onChangeSpawn(spawnRate + 0.5);
            if (onInteractionStart) onInteractionStart();
            setTimeout(() => { if (onInteractionEnd) onInteractionEnd(); }, 300);
          }}
        >
          +
        </button>
      </div>
      <div className="control-group">
        <button
          onClick={() => {
            onChangeGravity(Math.max(0, gravity - 40));
            if (onInteractionStart) onInteractionStart();
            setTimeout(() => { if (onInteractionEnd) onInteractionEnd(); }, 300);
          }}
        >
          -
        </button>
        <span>Gravity: {gravity}</span>
        <button
          onClick={() => {
            onChangeGravity(gravity + 40);
            if (onInteractionStart) onInteractionStart();
            setTimeout(() => { if (onInteractionEnd) onInteractionEnd(); }, 300);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
