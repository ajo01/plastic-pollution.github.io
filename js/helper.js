function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function colorClass(region) {
  if (
    region === "Asia" ||
    region === "Europe" ||
    region === "Africa" ||
    region === "Oceania"
  ) {
    return region.toLowerCase();
  } else if (region === "South America") {
    return "south-america";
  } else if (region === "North America") {
    return "north-america";
  }
}
