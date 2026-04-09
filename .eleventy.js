const { DateTime } = require("luxon");

module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Include .njk and .txt in template formats
  eleventyConfig.addTemplateFormats(["njk", "html", "md", "txt"]);

  eleventyConfig.addFilter("readableDate", dateObj => {
    if (!dateObj) return "";
    try {
      return DateTime.fromJSDate(new Date(dateObj), { zone: "utc" }).toFormat("LLL dd, yyyy");
    } catch(e) { return ""; }
  });

  eleventyConfig.addFilter("shortDate", dateObj => {
    if (!dateObj) return "";
    try {
      return DateTime.fromJSDate(new Date(dateObj), { zone: "utc" }).toFormat("LLL dd");
    } catch(e) { return ""; }
  });

  eleventyConfig.addFilter("isoDate", dateObj => {
    if (!dateObj) return "";
    try {
      return DateTime.fromJSDate(new Date(dateObj), { zone: "utc" }).toISO();
    } catch(e) { return ""; }
  });

  eleventyConfig.addFilter("limit", (arr, limit) => {
    if (!arr) return [];
    return arr.slice(0, limit);
  });

  eleventyConfig.addFilter("slice", (arr, start, end) => {
    if (!arr) return [];
    return end !== undefined ? arr.slice(start, end) : arr.slice(start);
  });

  eleventyConfig.addFilter("truncate", (str, length) => {
    if (!str) return "";
    const s = String(str);
    if (s.length <= length) return s;
    return s.substring(0, length).trim() + "...";
  });

  eleventyConfig.addFilter("striptags", (str) => {
    if (!str) return "";
    return String(str).replace(/<[^>]*>/g, "");
  });

  eleventyConfig.addFilter("title", (str) => {
    if (!str) return "";
    return String(str).replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
  });

  // Format number with commas: 345000 → "345,000"
  eleventyConfig.addFilter("formatNumber", (num) => {
    if (num === null || num === undefined) return "";
    return Number(num).toLocaleString("en-US");
  });

  eleventyConfig.addGlobalData("buildDate", () => new Date().toISOString());

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
