import * as PIXI from 'pixi.js';
import BaseShape from './BaseShape.js';

export default class CircleShape extends BaseShape {
  constructor(x, y, size, color) {
    super(x, y, size, color);

    const diameter = Math.ceil(size * 2 + 4);
    const cvs = document.createElement('canvas');
    cvs.width = diameter;
    cvs.height = diameter;
    const ctx = cvs.getContext('2d');
    // draw circle on offscreen canvas
    ctx.beginPath();
    ctx.arc(diameter / 2, diameter / 2, size, 0, Math.PI * 2);
    ctx.fillStyle = `#${(color >>> 0).toString(16).padStart(6, '0')}`;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#ffffff22';
    ctx.stroke();

    const tex = PIXI.Texture.from(cvs);
    const sprite = new PIXI.Sprite(tex);
    sprite.anchor.set(0.5);

    this.radius = size;
    this.pixiObject = sprite;
    this.pixiObject.position.set(x, y);

    this.area = Math.PI * size * size;
  }
}
