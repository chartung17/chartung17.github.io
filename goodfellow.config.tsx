import { blocks, categories } from "@goodfellow-cms/blocks";
import { defineConfig } from "@goodfellow-cms/core";
import { github } from "@goodfellow-cms/github";
import { installedBlocks, installedCategories } from "./blocks/installed";
import { ProjectLinks } from "./blocks/project-links";
import { Timeline } from "./blocks/timeline";
import { installedPlugins } from "./plugins/installed";

export default defineConfig({
  // The built-in blocks, those installed from the admin panel's Blocks screen, and this site's own.
  blocks: { ...blocks, ...installedBlocks, Timeline, ProjectLinks },
  categories: {
    ...categories,
    ...installedCategories,
    portfolio: { title: "Portfolio", components: ["Timeline", "ProjectLinks"] },
  },

  // Plugins installed from the admin panel's Plugins screen.
  plugins: installedPlugins,

  // Where the site is stored. Builds include the admin panel at /admin.
  backend: github({ repo: "chartung17/chartung17.github.io", branch: "master" }),
});
