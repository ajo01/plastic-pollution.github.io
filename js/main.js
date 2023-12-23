var nodeInfo;

d3.csv("data/output.csv").then((data) => {
  // convert strings to numbers
  data.forEach((d) => {
    d.GDP = +d.GDP.replace(/,/g, "");

    // Remove commas and then convert to a number
    d.Plastic_Waste = +d.Plastic_Waste.replace(/,/g, "");
    d.Inadequately_Managed = +d.Inadequately_Managed.replace(/,/g, "");

    if (d.Country == "Saint Vincent and the Grenadines") {
      d.Country = "St Vincent & the Grenadines";
    }
  });

  // // initialize chart
  bar = new BarChart(
    {
      parentElement: "#vis",
    },
    data
  );
  // render chart
  bar.updateVis();

  area = new AreaChart(
    {
      parentElement: "#area",
    },
    data
  );
  // render chart
  area.updateVis();

  sankey = new Sankey(
    {
      parentElement: "#sankey",
    },
    data
  );
  sankey.updateVis();

  linkedBarChart = new LinkedBarChart(
    {
      parentElement: "#linked",
    },
    data
  );
  linkedBarChart.updateVis();
});
