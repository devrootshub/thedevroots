// Dev Roots — Eleventy config
// Source lives in src/, the built site goes to _site/ (deployed by GitHub Actions).

const STAGES = {
  seedling: { emoji: "🌱", label: "seedling", plural: "seedlings", desc: "first thoughts" },
  growing: { emoji: "🌿", label: "growing", plural: "growing", desc: "still changing" },
  evergreen: { emoji: "🌳", label: "evergreen", plural: "evergreen", desc: "fully grown" },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function (eleventyConfig) {
  // Static files copied as-is
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/styles");
  eleventyConfig.addPassthroughCopy("src/scripts");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // All posts: any Markdown file inside src/blog/<year>-posts/
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*-posts/*.md").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addGlobalData("stages", STAGES);

  // ---- filters ----
  eleventyConfig.addFilter("shortDate", (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`);
  eleventyConfig.addFilter("longDate", (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`);
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("year", (d) => String(d.getUTCFullYear()));
  eleventyConfig.addFilter("isoDate", (d) => d.toISOString());
  eleventyConfig.addFilter("stage", (key) => STAGES[key] || STAGES.seedling);
  eleventyConfig.addFilter("topicSlug", (s) =>
    String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
  );
  eleventyConfig.addFilter("wordCount", (html) =>
    String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
  );
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  });
  eleventyConfig.addFilter("countStage", (posts, key) => posts.filter((p) => p.data.stage === key).length);
  eleventyConfig.addFilter("topics", (posts) => {
    const seen = new Map();
    posts.forEach((p) => seen.set(p.data.category, (seen.get(p.data.category) || 0) + 1));
    return [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }));
  });
  eleventyConfig.addFilter("groupByYear", (posts) => {
    const years = [];
    posts.forEach((p) => {
      const y = String(p.date.getUTCFullYear());
      let g = years.find((x) => x.year === y);
      if (!g) years.push((g = { year: y, posts: [] }));
      g.posts.push(p);
    });
    return years;
  });
  eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).toString());
  // Markdown renderer for frontmatter text (post intros)
  let mdLib;
  eleventyConfig.amendLibrary("md", (lib) => { mdLib = lib; });
  eleventyConfig.addFilter("renderMd", (text) => (mdLib ? mdLib.render(String(text || "")) : text));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}
