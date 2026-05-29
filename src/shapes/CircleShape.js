import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class CircleShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const circle = new PIXI.Graphics();
    circle.circle(0, 0, size);
    circle.fill(color);
    circle.stroke({ color: 0xffffff, width: 0.5 });

    this.pixiObject = circle;
    this.pixiObject.position.set(x, y);

    this.area = Math.PI * size * size;
  }
}
