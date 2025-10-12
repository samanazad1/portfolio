import { GitContributors } from "/Users/saman/development/my-portfolio/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-rc.112_vuepress@2.0.0-rc.24_@vuepress+bundler-vite@2.0.0-rc._9ebebcbe81b702ca79fa43106f88883f/node_modules/@vuepress/plugin-git/lib/client/components/GitContributors.js";
import { GitChangelog } from "/Users/saman/development/my-portfolio/node_modules/.pnpm/@vuepress+plugin-git@2.0.0-rc.112_vuepress@2.0.0-rc.24_@vuepress+bundler-vite@2.0.0-rc._9ebebcbe81b702ca79fa43106f88883f/node_modules/@vuepress/plugin-git/lib/client/components/GitChangelog.js";

export default {
  enhance: ({ app }) => {
    app.component("GitContributors", GitContributors);
    app.component("GitChangelog", GitChangelog);
  },
};
