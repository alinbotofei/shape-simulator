import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

function polygonArea(points) {
  let area = 0;
  for (let i = 0; i < points.length; i += 2) {
    const x1 = points[i];
    const y1 = points[i + 1];
    const x2 = points[(i + 2) % points.length];
    const y2 = points[(i + 3) % points.length];
    area += x1 * y2 - x2 * y1;
  }
  return Math.abs(area * 0.5);
}

export default class IrregularShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const vertexCount = 5 + Math.floor(Math.random() * 4);
    const radius = size;
    const points = [];
    for (let i = 0; i < vertexCount; i++) {
      const angle = (i / vertexCount) * Math.PI * 2;
      const distance = radius * (0.5 + Math.random() * 0.7);
      points.push(Math.cos(angle) * distance, Math.sin(angle) * distance);
    }

    const gfx = new PIXI.Graphics();
    gfx.lineStyle({ width: 1, color: 0x000000, alpha: 0.2 });
    gfx.beginFill(color, 1);
    gfx.drawPolygon(points);
    gfx.endFill();

    this.radius = radius;
    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);
    this.area = polygonArea(points);
  }
}
