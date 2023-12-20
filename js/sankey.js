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
    const graph = { nodes: [], links: [] };

    vis.data.forEach(function (d) {
      graph.nodes.push({ name: d.Region });
      graph.nodes.push({ name: d.Country });
      graph.links.push({
        source: d.Region,
        target: d.Country,
        value: d.Plastic_Waste,
      });
    });

    console.log("graph.nodes", graph.nodes);

    graph.links.forEach(function (d, i) {
      graph.links[i].source = graph.nodes.indexOf(graph.links[i].source);
      graph.links[i].target = graph.nodes.indexOf(graph.links[i].target);
    });

    console.log("links", graph.links);

    graph.nodes.forEach(function (d, i) {
      graph.nodes[i] = { name: d.name }; // Use d.name to access the name property
    });

    console.log("graph.nodes", graph.nodes);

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
    //    const { nodes, links } = sankey({ nodes: graph.nodes, links: graph.links });

    sankey.nodes(graph.nodes).links(graph.links);

    vis.renderVis();
  }

  renderVis() {
    let vis = this;
  }
}
