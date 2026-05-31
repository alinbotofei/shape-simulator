import CircleShape from './shapes/CircleShape.js';
import RegularPolygonShape from './shapes/RegularPolygonShape.js';
import EllipseShape from './shapes/EllipseShape.js';
import StarShape from './shapes/StarShape.js';
import IrregularShape from './shapes/IrregularShape.js';

export default class ShapeFactory {
  constructor() {
    this.shapeTypes = [
      { ShapeClass: CircleShape, args: [] },
      { ShapeClass: RegularPolygonShape, args: [3] },
      { ShapeClass: RegularPolygonShape, args: [4] },
      { ShapeClass: RegularPolygonShape, args: [5] },
      { ShapeClass: RegularPolygonShape, args: [6] },
      { ShapeClass: EllipseShape, args: [] },
      { ShapeClass: StarShape, args: [] },
    ];
    this.irregularType = { ShapeClass: IrregularShape, args: [] };
  }

  createTopSpawn(gameWidth, gameHeight) {
    const size = this.randomSize();
    const randomX = size + Math.random() * Math.max(0, gameWidth - size * 2);
    const initialY = -Math.ceil(size) - 8; // ensure spawn fully outside top
    const color = this.randomColor();

    const { ShapeClass, args } = this.randomShapeType();
    return new ShapeClass(randomX, initialY, size, color, ...args);
  }

  createAtPoint(x, y) {
    const size = this.randomSize();
    const color = this.randomColor();
    const isIrregular = Math.random() < 0.25;
    const shape = isIrregular ? this.irregularType : this.randomShapeType();

    return new shape.ShapeClass(x, y, size, color, ...shape.args);
  }

  randomShapeType() {
    return this.shapeTypes[Math.floor(Math.random() * this.shapeTypes.length)];
  }

  randomSize() {
    return 20 + Math.random() * 30;
  }

  randomColor() {
    const red = 128 + Math.floor(Math.random() * 128);
    const green = 128 + Math.floor(Math.random() * 128);
    const blue = 128 + Math.floor(Math.random() * 128);
    return (red << 16) | (green << 8) | blue;
  }
}
