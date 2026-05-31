export default class ControlsPanel {
  constructor(root, shapeManager, config) {
    this.root = root;
    this.shapeManager = shapeManager;
    this.config = config;

    this.spawnLabel = null;
    this.gravityLabel = null;

    this.render();
  }

  render() {
    this.root.innerHTML = `
      <div class="control-group">
        <button id="spawn-dec">−</button>
        <span id="spawn-label">${this.config.spawnRate} /s</span>
        <button id="spawn-inc">+</button>
      </div>
      <div class="control-group">
        <button id="gravity-dec">−</button>
        <span id="gravity-label">${this.config.gravity} px/s²</span>
        <button id="gravity-inc">+</button>
      </div>
    `;

    this.spawnLabel = this.root.querySelector('#spawn-label');
    this.gravityLabel = this.root.querySelector('#gravity-label');

    this.root.querySelector('#spawn-inc').addEventListener('click', () => this.adjustSpawnRate(1));
    this.root.querySelector('#spawn-dec').addEventListener('click', () => this.adjustSpawnRate(-1));
    this.root.querySelector('#gravity-inc').addEventListener('click', () => this.adjustGravity(20));
    this.root.querySelector('#gravity-dec').addEventListener('click', () => this.adjustGravity(-20));
  }

  adjustSpawnRate(delta) {
    this.shapeManager.setSpawnRate(this.config.spawnRate + delta);
    this.spawnLabel.textContent = `${this.config.spawnRate} /s`;
  }

  adjustGravity(delta) {
    this.shapeManager.setGravity(this.config.gravity + delta);
    this.gravityLabel.textContent = `${this.config.gravity} px/s²`;
  }
}
