export default class ShapeManager {
  constructor(gameArea, shapeFactory, config) {
    this.gameArea = gameArea;
    this.shapeFactory = shapeFactory;
    this.config = config;

    this.shapes = [];
    this.timeSinceLastSpawn = 0;
  }

  update(dt) {
    this.timeSinceLastSpawn += dt;
    const spawnInterval = 1 / this.config.spawnRate;

    if (this.timeSinceLastSpawn >= spawnInterval && this.shapes.length < this.config.maxShapes) {
      this.spawn();
      this.timeSinceLastSpawn = 0;
    }

    for (let i = this.shapes.length - 1; i >= 0; i--) {
      const shape = this.shapes[i];
      shape.update(dt, this.config.gravity);

      if (shape.isOffScreen(this.config.gameHeight)) {
        this.removeAt(i);
      }
    }
  }

  spawn() {
    const shape = this.shapeFactory.createTopSpawn(this.config.gameWidth, this.config.gameHeight);
    this.add(shape);
  }

  spawnAt(point) {
    const shape = this.shapeFactory.createAtPoint(point.x, point.y);
    this.add(shape);
  }

  add(shape) {
    this.shapes.push(shape);
    this.gameArea.addShape(shape.pixiObject, shape);
  }

  remove(shape) {
    const index = this.shapes.indexOf(shape);
    if (index !== -1) {
      this.removeAt(index);
    }
  }

  removeAt(index) {
    const shape = this.shapes[index];
    this.shapes.splice(index, 1);
    this.gameArea.removeShape(shape.pixiObject);
    shape.destroy();
  }

  getStats() {
    let totalArea = 0;
    for (const shape of this.shapes) {
      totalArea += shape.area;
    }
    return {
      count: this.shapes.length,
      area: Math.round(totalArea),
    };
  }

  setSpawnRate(rate) {
    this.config.spawnRate = Math.max(1, Number(rate) || 1);
  }

  setGravity(value) {
    this.config.gravity = Math.max(0, Number(value) || 0);
  }
}
