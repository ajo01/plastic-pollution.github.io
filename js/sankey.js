class Sankey {
  /**
   * Class constructor with initial configuration
   * @param {Object}
   */
  constructor(_config, data, nodes, links) {
    this.config = {
      parentElement: _config.parentElement,
      containerWidth: 1100,
      containerHeight: 2400,
      margin: {
        top: 150,
        right: 50,
        bottom: 100,
        left: 200,
      },
      tooltipPadding: 15,
    };
    this.data = data;
    this.nodes = nodes;
    this.links = links;
    this.initVis();
  }
  initVis() {
    let vis = this;

    vis.svg = d3.select(vis.config.parentElement).append("svg");
    vis.chart = vis.svg
      .append("g")
      .attr(
        "transform",
        `translate(${vis.config.margin.left},${vis.config.margin.top})`
      );

    vis.data = vis.data.sort(function (a, b) {
      return b["Plastic_Waste"] - a["Plastic_Waste"];
    });
  }

  updateVis() {
    let vis = this;
    const nodes = vis.nodes;
    const links = vis.links;

    vis.sankeyChart = d3Sankey
      .sankey()
      .nodeId((d, i) => i)
      .nodeWidth(15)
      .nodePadding(10)
      .extent([
        [vis.config.margin.left, vis.config.margin.top],
        [vis.width, vis.height],
      ])({ nodes, links });
  }
}
