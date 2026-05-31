export default class BaseShape {
  constructor(x, y, size, color = 0xff0000) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;

    this.vy = 0;
    this.area = 0;

    this.pixiObject = null;
  }

  update(dt, gravity) {
    this.vy += gravity * dt;
    this.y += this.vy * dt;

    if (this.pixiObject && this.pixiObject.position && typeof this.pixiObject.position.set === 'function') {
      this.pixiObject.position.set(this.x, this.y);
    }
  }

  containsPoint(point) {
    if (!this.pixiObject) return false;
    const localPoint = this.pixiObject.toLocal(point);
    return this.pixiObject.getLocalBounds().contains(localPoint.x, localPoint.y);
  }

  destroy() {
    if (this.pixiObject) {
      if (this.pixiObject.parent) this.pixiObject.parent.removeChild(this.pixiObject);
      // free PIXI graphics resources
      if (typeof this.pixiObject.destroy === 'function') {
        try {
          this.pixiObject.destroy({ children: true, texture: true, baseTexture: true });
        } catch (e) {
          this.pixiObject.destroy && this.pixiObject.destroy();
        }
      }
    }
    this.pixiObject = null;
  }

  isOffScreen(gameHeight) {
    // consider the shape fully out of view when its top is below the bottom edge
    const radius = this.size || 0;
    return (this.y - radius) > gameHeight;
  }
}
