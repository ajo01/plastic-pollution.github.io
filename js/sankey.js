const minHeight = 1;

class Sankey {
  /**
   * Class constructor with initial configuration
   * @param {Object} _config - Configuration object
   * @param {Array} data - Data array
   */
  constructor(_config, data) {
    this.config = {
      parentElement: _config.parentElement,
      containerWidth: 850,
      containerHeight: 3150,
      margin: {
        top: 150,
        right: 0,
        bottom: 150,
        left: 20,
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

    vis.data = vis.data.sort(function (a, b) {
      return a["Plastic_Waste"] - b["Plastic_Waste"];
    });

    // Set up SVG and chart dimensions
    vis.svg = d3
      .select(vis.config.parentElement)
      .append("svg")
      .attr("width", vis.config.containerWidth)
      .attr("height", vis.config.containerHeight)
      .attr("class", "sankey-svg");

    vis.chart = vis.svg
      .append("g")
      .attr(
        "transform",
        `translate(${vis.config.margin.left},${vis.config.margin.top})`
      );

    // Derive nodes and links from the data
    vis.data.forEach(function (d) {
      vis.nodes.push({ name: d.Region, isRegion: true });
      vis.nodes.push({ name: d.Country, isRegion: false });
      vis.links.push({
        source: d.Region,
        target: d.Country,
        value: d.Plastic_Waste,
      });
    });

    vis.chart
      .append("text")
      .attr("x", vis.config.margin.left)
      .attr("y", -2900)
      .text("Region")
      .style("font-size", "12px");

    vis.chart
      .append("text")
      .attr("x", vis.config.containerWidth - 30)
      .attr("y", -2900)
      .text("Plastic waste generation by country")
      .style("text-anchor", "end")
      .style("font-size", "12px");

    vis.updateVis();
  }

  updateVis() {
    let vis = this;

    vis.renderVis();
  }

  renderVis() {
    let vis = this;

    // Create the Sankey layout
    let sankey = d3
      .sankey()
      .nodeId(function (d) {
        return d.name;
      })
      .nodeSort((a, b) => {
        return b["Plastic_Waste"] - a["Plastic_Waste"];
      })
      .nodeWidth(3)
      .extent([
        [vis.config.margin.left, vis.config.margin.top],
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

    nodeInfo = nodes;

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
      .style("stroke-width", ({ width }) => Math.max(minHeight, width))
      .style("fill", "none")
      .style("opacity", ({ width }) => {
        if (width < 4) {
          return 0.3;
        }
        return 0.9;
      })
      .style("mix-blend-mode", "hard-light");

    vis.linkPath
      .on("mouseover", (event, d) => {
        d3
          .select("#tooltip")
          .style("display", "block")
          .style("left", event.pageX + vis.config.tooltipPadding + "px")
          .style("top", event.pageY + vis.config.tooltipPadding + "px").html(`
          <div>${d.source.name}</div>
          <div>${d.target.name}</div>
          <div>Plastic waste: ${d.target.value / 1000} tonnes per day</div>
       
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
      .style("fill", "white")
      .style("opacity", 0.8);

    vis.nodeRect
      .on("mouseover", (event, d) => {
        d3
          .select("#tooltip")
          .style("display", "block")
          .style("left", event.pageX + vis.config.tooltipPadding + "px")
          .style("top", event.pageY + vis.config.tooltipPadding + "px").html(`
          <div>${d.name}</div>
       
      `);
      })
      .on("mouseleave", () => {
        d3.select("#tooltip").style("display", "none");
      });

    vis.nodesLabels = vis.chart
      .selectAll(".node-label")
      .data(nodes)
      .enter()
      .append("text")
      .attr("class", "node-label")
      .text((d) => {
        if (!d.isRegion) {
          return d.name;
        }
      })
      .attr("x", vis.config.containerWidth - 40)
      .attr("y", (d) => {
        return -(d.y0 + d.y1) / 2 + 4;
      })
      .attr("text-anchor", "end");

    const positions = [
      { position: -2770, region: "North America" },
      { position: -2510, region: "asia" },
      { position: -2300, region: "south america" },
      { position: -2160, region: "europe" },
      { position: -2040, region: "africa" },
      { position: -2005, region: "oceania" },
    ];

    vis.nodesLabelsRegion = vis.chart
      .selectAll(".node-label-narses")
      .data(positions)
      .enter()
      .append("text")
      .attr("class", "node-label-narses")
      .text((d) => d.region)
      .attr("x", 40)
      .attr("y", (d) => d.position);
  }
}
