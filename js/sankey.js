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
    vis.graph = { nodes: [], links: [] };

    vis.data.forEach(function (d) {
      vis.graph.nodes.push({ name: d.Region });
      vis.graph.nodes.push({ name: d.Country });
      vis.graph.links.push({
        source: d.Region,
        target: d.Country,
        value: d.Plastic_Waste,
      });
    });

    console.log("vis.graph.nodes", vis.graph.nodes);

    vis.graph.links.forEach(function (d, i) {
      vis.graph.links[i].source = vis.graph.nodes.indexOf(
        vis.graph.links[i].source
      );
      vis.graph.links[i].target = vis.graph.nodes.indexOf(
        vis.graph.links[i].target
      );
    });

    console.log("links", vis.graph.links);

    vis.graph.nodes.forEach(function (d, i) {
      vis.graph.nodes[i] = { name: d.name }; // Use d.name to access the name property
    });

    console.log("vis.graph.nodes", vis.graph.nodes);

    const sankey = d3
      .sankey()
      .nodeWidth(36)
      .nodePadding(40)
      .size([vis.width, vis.height]);

    // const sankey = d3
    //   .sankey()
    //   .nodeId(function (d) {
    //     return d.name;
    //   })
    //   .nodeWidth(15)
    //   .nodePadding(10)
    //   .extent([
    //     [vis.config.margin.left, vis.config.margin.top],
    //     [vis.width, vis.height],
    //   ]);
    //    const { nodes, links } = sankey({ nodes: vis.graph.nodes, links: vis.graph.links });

    sankey.nodes(vis.graph.nodes).links(vis.graph.links);

    vis.renderVis();
  }

  renderVis() {
    let vis = this;

    const nodes = vis.chart
      .selectAll(".node")
      .data(vis.graph.nodes, (d) => d.id);

    const nodesEnter = nodes.enter().append("g").attr("class", "node");

    nodes
      .merge(nodesEnter)
      .selectAll("rect")
      .data((d) => [d])
      .join("rect")
      .attr("x", (d) => 20)
      .attr("y", (d) => 0)
      .attr("height", (d) => 200)
      .attr("width", (d) => 200)
      .attr("stroke", "black")
      .attr("fill", "white")
      .merge(nodes);

    nodes.exit().remove();
  }
}
