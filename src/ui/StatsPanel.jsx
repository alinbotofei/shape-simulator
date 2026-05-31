import React from 'react';

export default function StatsPanel({ stats }) {
  return (
    <div className="stats-panel">
      <div className="stat-item">
        <span className="stat-label">Shapes:</span>
        <span className="stat-value">{stats.count}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Area:</span>
        <span className="stat-value">{Math.round(stats.area)}</span>
        <span className="stat-unit">px²</span>
      </div>
    </div>
  );
}
