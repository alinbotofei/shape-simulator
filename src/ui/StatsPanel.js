export default class StatsPanel {
  constructor(root) {
    this.root = root;
    this.countElement = null;
    this.areaElement = null;

    this.render();
  }

  render() {
    this.root.innerHTML = `
      <div class="stat-item">
        <span class="stat-label">Shapes:</span>
        <span class="stat-value" id="shape-count">0</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Area:</span>
        <span class="stat-value" id="shape-area">0</span>
        <span class="stat-unit">px²</span>
      </div>
    `;

    this.countElement = this.root.querySelector('#shape-count');
    this.areaElement = this.root.querySelector('#shape-area');
  }

  update(stats) {
    this.countElement.textContent = stats.count;
    this.areaElement.textContent = stats.area;
  }
}
