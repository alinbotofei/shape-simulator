import * as PIXI from 'pixi.js';

export default class GameArea extends PIXI.EventEmitter {
  constructor(stage, config) {
    super();

    this.stage = stage;
    this.config = config;

    this.container = new PIXI.Container();
    this.stage.addChild(this.container);

    const bg = new PIXI.Graphics();
    bg.rect(0, 0, config.gameWidth, config.gameHeight);
    bg.fill(0x12162a);
    bg.stroke({ color: 0x2f3546, width: 1 });
    this.container.addChild(bg);

    const maskShape = new PIXI.Graphics();
    maskShape.rect(0, 0, config.gameWidth, config.gameHeight);
    maskShape.fill(0xffffff);

    this.shapesContainer = new PIXI.Container();
    this.shapesContainer.mask = maskShape;
    this.container.addChild(this.shapesContainer);

    this.setupPointerEvents();
  }

  setupPointerEvents() {
    this.container.eventMode = 'static';
    this.container.on('pointertap', (event) => {
      const point = event.getLocalPosition(this.container);

      for (const child of this.shapesContainer.children) {
        if (child.shapeRef && child.shapeRef.containsPoint(point)) {
          this.emit('shape-click', child.shapeRef);
          return;
        }
      }

      this.emit('click', point);
    });
  }

  addShape(pixiObject, shapeInstance) {
    pixiObject.shapeRef = shapeInstance;
    this.shapesContainer.addChild(pixiObject);
  }

  removeShape(pixiObject) {
    this.shapesContainer.removeChild(pixiObject);
  }

  getShapesContainer() {
    return this.shapesContainer;
  }

  handleResize() {}
}
