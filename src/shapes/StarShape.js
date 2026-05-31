import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class StarShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const gfx = new PIXI.Graphics();
    gfx.star(0, 0, 5, size, size * 0.45);
    gfx.fill(color);
    gfx.stroke({ width: 1, color: 0x000000, alpha: 0.2 });

    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);

    this.area = size * size * 1.72 * 0.5;
  }
}
