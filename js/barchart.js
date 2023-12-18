class BarChart {
  /**
   * Class constructor with initial configuration
   * @param {Object}
   */
  constructor(_config, data) {
    this.config = {
      parentElement: _config.parentElement,
      containerWidth: 1000,
      containerHeight: 1500,
      margin: {
        top: 50,
        right: 100,
        bottom: 50,
        left: 150,
      },
    };
    this.data = data;
    this.initVis();
  }

  //  Create SVG area, initialize scales and axes
  initVis() {
    let vis = this;

    // Sort the array by the specified property
    vis.data = vis.data.sort(function (a, b) {
      // Use localeCompare for string comparison
      return b["Country"].localeCompare(a["Country"]);
    });

    vis.width =
      vis.config.containerWidth -
      vis.config.margin.left -
      vis.config.margin.right;
    vis.height =
      vis.config.containerHeight -
      vis.config.margin.top -
      vis.config.margin.bottom;

    vis.svg = d3
      .select(vis.config.parentElement)
      .append("svg")
      .attr("width", vis.config.containerWidth)
      .attr("height", vis.config.containerHeight)
      .attr("id", "bar-chart");

    // create chart
    vis.chart = vis.svg
      .append("g")
      .attr(
        "transform",
        `translate(${vis.config.margin.left},${vis.config.margin.top})`
      );

    vis.xScale = d3.scaleLinear().range([0, vis.width]);
    vis.yScale = d3.scaleBand().range([vis.height, 0]);

    vis.yAxis = d3.axisLeft(vis.yScale).ticks(100).tickSize(vis.width);
    vis.xAxis = d3
      .axisBottom(vis.xScale)
      .tickSize(0)
      .ticks(5)
      .tickFormat((d) => `${d * 100}%`);

    // append x and y axis element to chart
    vis.xAxisG = vis.chart
      .append("g")
      .attr("transform", `translate(0,-20)`)
      .attr("class", "bar-x-axis");
    vis.yAxisG = vis.chart
      .append("g")
      .attr("transform", `translate(${vis.width},0)`)
      .attr("class", "bar-y-axis");
  }

  // Prepare data and scales
  updateVis() {
    let vis = this;

    vis.yScale.domain(vis.data.map((d) => d.Country));
    vis.xScale.domain([0, d3.max(vis.data, (d) => d.Inadequately_Managed)]);

    vis.renderVis();
  }

  //Bind data to visual elements, update axes
  renderVis() {
    let vis = this;

    vis.bar = vis.chart
      .selectAll(".bar")
      .data(vis.data)
      .join("rect")
      .attr("x", 0)
      .attr("y", (d) => vis.yScale(d["Country"]))
      .attr("width", (d) => vis.width - vis.xScale(d["Inadequately_Managed"]))
      .attr("height", vis.yScale.bandwidth());

    vis.xAxisG.call(vis.xAxis);
    vis.yAxisG.call(vis.yAxis);
  }
}
