import CircleShape from './shapes/CircleShape.js';

export default class ShapeFactory {
  constructor() {
    this.shapeTypes = [CircleShape];
  }

  createTopSpawn(gameWidth, gameHeight) {
    const randomX = Math.random() * gameWidth;
    const initialY = -40;
    const size = this.randomSize();
    const color = this.randomColor();

    const ShapeClass = this.randomShapeType();
    return new ShapeClass(randomX, initialY, size, color);
  }

  createAtPoint(x, y) {
    const size = this.randomSize();
    const color = this.randomColor();

    const ShapeClass = this.randomShapeType();
    return new ShapeClass(x, y, size, color);
  }

  randomShapeType() {
    return this.shapeTypes[Math.floor(Math.random() * this.shapeTypes.length)];
  }

  randomSize() {
    return 20 + Math.random() * 30;
  }

  randomColor() {
    return Math.floor(Math.random() * 0xffffff);
  }
}
