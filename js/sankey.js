class Sankey {
  /**
   * Class constructor with initial configuration
   * @param {Object} _config - Configuration object
   * @param {Array} data - Data array
   */
  constructor(_config, data) {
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
    this.nodes = [];
    this.links = [];
    this.initVis();
  }

  initVis() {
    let vis = this;

    // Set up SVG and chart dimensions
    vis.svg = d3
      .select(vis.config.parentElement)
      .append("svg")
      .attr("width", vis.config.containerWidth)
      .attr("height", vis.config.containerHeight);

    vis.chart = vis.svg
      .append("g")
      .attr(
        "transform",
        `translate(${vis.config.margin.left},${vis.config.margin.top})`
      );

    vis.data = vis.data.sort(function (a, b) {
      return b["Plastic_Waste"] - a["Plastic_Waste"];
    });

    // Derive nodes and links from the data
    vis.data.forEach(function (d) {
      vis.nodes.push({ name: d.Region });
      vis.nodes.push({ name: d.Country });
      vis.links.push({
        source: d.Region,
        target: d.Country,
        value: d.Plastic_Waste,
      });
    });

    vis.updateVis();
  }

  updateVis() {
    let vis = this;

    // Create the Sankey layout
    let sankey = d3
      .sankey()
      .nodeId(function (d) {
        return d.name;
      })
      .nodeWidth(15)
      .nodePadding(100)
      .extent([
        [0, 0],
        [
          vis.config.containerWidth -
            vis.config.margin.left -
            vis.config.margin.right,
          vis.config.containerHeight -
            vis.config.margin.top -
            vis.config.margin.bottom,
        ],
      ]);

    // Compute the layout
    let { nodes, links } = sankey({
      nodes: vis.nodes.map((d) => Object.assign({}, d)),
      links: vis.links.map((d) => Object.assign({}, d)),
    });

    // Draw links
    vis.linkPath = vis.chart
      .selectAll(".link")
      .data(links)
      .enter()
      .append("path")
      .attr("class", (d) => {
        return `link ${colorClass(d.source.name)}`;
      })
      .attr("d", d3.sankeyLinkHorizontal())
      .style("stroke-width", function (d) {
        return Math.max(1, d.width);
      })
      .style("fill", "none");

    vis.linkPath
      .on("mouseover", (event, d) => {
        d3
          .select("#tooltip")
          .style("display", "block")
          .style("left", event.pageX + vis.config.tooltipPadding + "px")
          .style("top", event.pageY + vis.config.tooltipPadding + "px").html(`
          <div>${d.source.name}</div>
          <div>${d.target.name}</div>
       
      `);
      })
      .on("mouseleave", () => {
        d3.select("#tooltip").style("display", "none");
      });

    // Draw nodes
    vis.nodeRect = vis.chart
      .selectAll(".node")
      .data(nodes)
      .enter()
      .append("rect")
      .attr("class", "node")
      .attr("x", function (d) {
        return d.x0;
      })
      .attr("y", function (d) {
        return d.y0;
      })
      .attr("height", function (d) {
        return d.y1 - d.y0;
      })
      .attr("width", function (d) {
        return d.x1 - d.x0;
      })
      .style("fill", "steelblue")
      .style("opacity", 0.7);

    vis.renderVis();
  }

  renderVis() {
    // You can add any additional rendering logic or interactions here
  }
}
