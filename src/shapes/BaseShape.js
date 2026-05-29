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

    if (this.pixiObject) {
      this.pixiObject.position.set(this.x, this.y);
    }
  }

  containsPoint(point) {
    if (!this.pixiObject) return false;
    const localPoint = this.pixiObject.toLocal(point);
    return this.pixiObject.getLocalBounds().contains(localPoint.x, localPoint.y);
  }

  destroy() {
    if (this.pixiObject && this.pixiObject.parent) {
      this.pixiObject.parent.removeChild(this.pixiObject);
    }
    this.pixiObject = null;
  }

  isOffScreen(gameHeight) {
    return this.y > gameHeight;
  }
}
