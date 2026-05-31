import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class StarShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const gfx = new PIXI.Graphics();
    gfx.lineStyle({ width: 1, color: 0x000000, alpha: 0.2 });
    gfx.beginFill(color, 1);
    gfx.drawStar(0, 0, 5, size, size * 0.5);
    gfx.endFill();

    this.radius = size;
    this.pixiObject = gfx;
    this.pixiObject.position.set(x, y);
    this.area = size * size * 0.75;
  }
}
