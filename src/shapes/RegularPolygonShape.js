import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class RegularPolygonShape extends BaseShape {
  constructor(x, y, size, color, sides = 5) {
    super(x, y, size, color);

    this.sides = Math.max(3, Math.floor(sides));
    const radius = size;
    const gfx = new PIXI.Graphics();
    gfx.lineStyle({ width: 1, color: 0x000000, alpha: 0.2 });
    gfx.beginFill(color, 1);

    const angleStep = (Math.PI * 2) / this.sides;
    const points = [];
    for (let i = 0; i < this.sides; i++) {
      const a = i * angleStep - Math.PI / 2;
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      points.push(px, py);
    }
    gfx.drawPolygon(points);
    gfx.endFill();

    this.radius = radius;
    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);

    // approximate polygon area
    this.area = 0.5 * this.sides * radius * radius * Math.sin((2 * Math.PI) / this.sides);
  }
}
