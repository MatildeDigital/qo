module.exports = function (eleventyConfig) {
  // Assets copiados tal-e-qual para /assets no site final
  eleventyConfig.addPassthroughCopy("assets");
  // Ficheiros na raiz que devem ir para o site final
  eleventyConfig.addPassthroughCopy({ "admin": "admin" });

  // Filtro de datas em português (ex.: "2 de junho de 2025")
  const MESES = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
  ];
  eleventyConfig.addFilter("dataPt", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    if (isNaN(d)) return String(value);
    return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("dataCurta", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    if (isNaN(d)) return String(value);
    const abrev = MESES.map((m) => m.slice(0, 3));
    return `${d.getUTCDate()} ${abrev[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });

  // Coleções ordenadas por data (mais recentes primeiro)
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => new Date(b.data.data) - new Date(a.data.data))
  );

  // Obras de portfólio ordenadas pelo campo `ordem`
  eleventyConfig.addCollection("obras", (api) =>
    api
      .getFilteredByGlob("src/portfolio/*.md")
      .sort((a, b) => (a.data.ordem || 0) - (b.data.ordem || 0))
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html", "11ty.js"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
