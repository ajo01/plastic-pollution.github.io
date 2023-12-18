class BarChart {
  /**
   * Class constructor with initial configuration
   * @param {Object}
   */
  constructor(_config, _data) {
    this.config = {
      parentElement: _config.parentElement,
      containerWidth: 500,
      containerHeight: 500,
      margin: {},
    };
    this.data = _data;
    this.initVis();
  }

  //  Create SVG area, initialize scales and axes
  initVis() {
    let vis = this;
  }

  // Prepare data and scales
  updateVis() {
    let vis = this;

    vis.renderVis();
  }

  //Bind data to visual elements, update axes
  renderVis() {
    let vis = this;
  }
}
