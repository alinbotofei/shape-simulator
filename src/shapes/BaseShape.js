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
    const b = this.pixiObject.getBounds();
    return point.x >= b.x && point.x <= b.x + b.width
        && point.y >= b.y && point.y <= b.y + b.height;
  }

  isOffScreen(gameHeight) {
    return (this.y - this.size) > gameHeight;
  }

  destroy() {
    if (this.pixiObject) {
      if (this.pixiObject.parent) {
        this.pixiObject.parent.removeChild(this.pixiObject);
      }
      this.pixiObject.destroy({ children: true, texture: true });
    }
    this.pixiObject = null;
  }
}
