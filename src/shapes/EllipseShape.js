import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class EllipseShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const gfx = new PIXI.Graphics();
    gfx.ellipse(0, 0, size, size * 0.6);
    gfx.fill(color);
    gfx.stroke({ width: 1, color: 0x000000, alpha: 0.2 });

    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);

    this.area = Math.PI * size * (size * 0.6);
  }
}
