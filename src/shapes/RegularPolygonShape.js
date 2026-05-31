import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class RegularPolygonShape extends BaseShape {
  constructor(x, y, size, color, sides = 5) {
    super(x, y, size, color);

    this.sides = Math.max(3, Math.floor(sides));
    const angleStep = (Math.PI * 2) / this.sides;
    const points = [];
    for (let i = 0; i < this.sides; i++) {
      const a = i * angleStep - Math.PI / 2;
      points.push(Math.cos(a) * size, Math.sin(a) * size);
    }

    const gfx = new PIXI.Graphics();
    gfx.poly(points);
    gfx.fill(color);
    gfx.stroke({ width: 1, color: 0x000000, alpha: 0.2 });

    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);

    this.area = 0.5 * this.sides * size * size * Math.sin((2 * Math.PI) / this.sides);
  }
}
