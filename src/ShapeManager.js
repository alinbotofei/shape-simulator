export default class ShapeManager {
  constructor(gameArea, shapeFactory, config) {
    this.gameArea = gameArea;
    this.shapeFactory = shapeFactory;
    this.config = config;

    this.shapes = [];
    this.timeSinceLastSpawn = 0;
    this.paused = false;
  }

  update(deltaTime) {
    if (this.paused) return;
    // Auto spawn
    this.timeSinceLastSpawn += deltaTime;
    const spawnInterval = 1 / this.config.spawnRate;

    if (this.timeSinceLastSpawn >= spawnInterval && this.shapes.length < this.config.maxShapes) {
      this.spawn();
      this.timeSinceLastSpawn = 0;
    }

    // Update all shapes
    for (let i = this.shapes.length - 1; i >= 0; i--) {
      const shape = this.shapes[i];
      shape.update(deltaTime, this.config.gravity);

      // Remove off-screen shapes
      if (shape.isOffScreen(this.config.gameHeight)) {
        this.removeAt(i);
      }
    }
  }

  setPaused(flag) {
    this.paused = !!flag;
  }

  spawn() {
    const shape = this.shapeFactory.createTopSpawn(
      this.config.gameWidth,
      this.config.gameHeight
    );
    this.add(shape);
  }

  spawnAt(point) {
    const shape = this.shapeFactory.createAtPoint(point.x, point.y);
    this.add(shape);
  }

  add(shape) {
    this.shapes.push(shape);
    this.gameArea.addShape(shape);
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
    this.gameArea.removeShape(shape);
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

  // allow runtime adjustment of spawn rate
  setSpawnRate(rate) {
    this.config.spawnRate = Math.max(0, Number(rate) || 0);
  }

  // allow runtime adjustment of gravity
  setGravity(value) {
    this.config.gravity = Number(value) || 0;
  }

  destroy() {
    // remove and destroy all shapes
    for (let i = this.shapes.length - 1; i >= 0; i--) {
      const s = this.shapes[i];
      try {
        this.gameArea.removeShape(s);
      } catch (e) {
        // ignore
      }
    }
    this.shapes = [];
  }
}
