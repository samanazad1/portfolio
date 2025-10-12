export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/index.html.js"), meta: {"title":""} }],
  ["/about/", { loader: () => import(/* webpackChunkName: "about_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/about/index.html.js"), meta: {"title":"About Me"} }],
  ["/contact/", { loader: () => import(/* webpackChunkName: "contact_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/contact/index.html.js"), meta: {"title":"Contact Me"} }],
  ["/skills/", { loader: () => import(/* webpackChunkName: "skills_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/skills/index.html.js"), meta: {"title":"Skills & Technologies"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/404.html.js"), meta: {"title":""} }],
]);
