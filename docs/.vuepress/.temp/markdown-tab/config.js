import { CodeTabs } from "/Users/saman/development/my-portfolio/node_modules/.pnpm/@vuepress+plugin-markdown-tab@2.0.0-rc.112_markdown-it@14.1.0_vuepress@2.0.0-rc.24_@vue_0c1ea6a8f4def75bedddf7a95cc90e80/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/CodeTabs.js";
import { Tabs } from "/Users/saman/development/my-portfolio/node_modules/.pnpm/@vuepress+plugin-markdown-tab@2.0.0-rc.112_markdown-it@14.1.0_vuepress@2.0.0-rc.24_@vue_0c1ea6a8f4def75bedddf7a95cc90e80/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/Tabs.js";
import "/Users/saman/development/my-portfolio/node_modules/.pnpm/@vuepress+plugin-markdown-tab@2.0.0-rc.112_markdown-it@14.1.0_vuepress@2.0.0-rc.24_@vue_0c1ea6a8f4def75bedddf7a95cc90e80/node_modules/@vuepress/plugin-markdown-tab/lib/client/styles/vars.css";

export default {
  enhance: ({ app }) => {
    app.component("CodeTabs", CodeTabs);
    app.component("Tabs", Tabs);
  },
};
