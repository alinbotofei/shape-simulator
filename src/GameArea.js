import * as PIXI from 'pixi.js';

export default class GameArea extends PIXI.EventEmitter {
  constructor(stage, config) {
    super();

    this.stage = stage;
    this.config = config;

    this.container = new PIXI.Container();
    this.stage.addChild(this.container);

    // Rectangle background
    const rect = new PIXI.Graphics();
    rect.rect(0, 0, config.gameWidth, config.gameHeight);
    rect.fill(0x12162a);
    rect.stroke({ color: 0x2f3546, width: 1 });
    this.container.addChild(rect);

    // Mask for shapes outside boundary
    const maskShape = new PIXI.Graphics();
    maskShape.rect(0, 0, config.gameWidth, config.gameHeight);
    maskShape.fill(0xffffff);
    const mask = new PIXI.Mask.GeometryMask(maskShape);

    // Container for falling shapes
    this.shapesContainer = new PIXI.Container();
    this.shapesContainer.mask = mask;
    this.container.addChild(this.shapesContainer);

    this.setupPointerEvents();
  }

  setupPointerEvents() {
    this.container.eventMode = 'static';
    this.container.on('pointertap', (event) => {
      const point = event.getLocalPosition(this.container);
      
      // Check if any shape was clicked
      for (const child of this.shapesContainer.children) {
        if (child.shape && child.shape.containsPoint(point)) {
          this.emit('shape-click', child.shape);
          return;
        }
      }

      // Emit canvas click
      this.emit('click', point);
    });
  }

  addShape(pixiObject, shapeInstance) {
    pixiObject.shape = shapeInstance;
    this.shapesContainer.addChild(pixiObject);
  }

  removeShape(pixiObject) {
    this.shapesContainer.removeChild(pixiObject);
  }

  getShapesContainer() {
    return this.shapesContainer;
  }

  handleResize() {
    // TODO: responsive resize logic
  }
}
