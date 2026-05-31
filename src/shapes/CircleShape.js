import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class CircleShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const gfx = new PIXI.Graphics();
    gfx.circle(0, 0, size);
    gfx.fill(color);
    gfx.stroke({ width: 1, color: 0xffffff, alpha: 0.12 });

    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);

    this.area = Math.PI * size * size;
  }
}
