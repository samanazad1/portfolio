export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/index.html.js"), meta: {"title":""} }],
  ["/about/", { loader: () => import(/* webpackChunkName: "about_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/about/index.html.js"), meta: {"title":"About Me"} }],
  ["/projects/", { loader: () => import(/* webpackChunkName: "projects_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/projects/index.html.js"), meta: {"title":"Projects"} }],
  ["/contact/", { loader: () => import(/* webpackChunkName: "contact_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/contact/index.html.js"), meta: {"title":"Contact Me"} }],
  ["/skills/", { loader: () => import(/* webpackChunkName: "skills_index.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/skills/index.html.js"), meta: {"title":"Skills & Technologies"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/404.html.js"), meta: {"title":""} }],
]);

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateRoutes) {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
  }
  if (__VUE_HMR_RUNTIME__.updateRedirects) {
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ routes, redirects }) => {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  })
}
