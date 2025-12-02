import yaml from "js-yaml";
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  eleventyConfig.setLiquidOptions({
    timezoneOffset: "Australia/Melbourne",
  });

  eleventyConfig.addDataExtension("yml, yaml", (contents) =>
    yaml.load(contents),
  );

  const md = markdownIt({
    html: true,
    linkify: true,
    typographer: true,
  });
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.setLayoutResolution(false);
  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
  eleventyConfig.addPassthroughCopy({
    "_tmp/styles.css": "css/styles.css",
  });

  ["docs", "js", "images"].forEach((path) =>
    eleventyConfig.addPassthroughCopy(path),
  );

  // Sort nav bar collections
  console.log("Adding collection 'primaryNav' for tag 'primary'");
  eleventyConfig.addCollection("primaryNav", (collectionsApi) => {
    console.log(
      "DEBUG collectionsApi.getAll().length: ",
      collectionsApi.getAll().length,
    );
    return collectionsApi
      .getFilteredByTag("primary")
      .sort((pageA, pageB) => pageA.data.order - pageB.data.order);
  });
}

export const config = {
  dir: {
    layouts: "_layouts",
  },
};
