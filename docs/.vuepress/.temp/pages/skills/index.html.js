import comp from "/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/skills/index.html.vue"
const data = JSON.parse("{\"path\":\"/skills/\",\"title\":\"Skills & Technologies\",\"lang\":\"en-US\",\"frontmatter\":{},\"git\":{\"updatedTime\":1760303576000,\"contributors\":[{\"name\":\"samanazad1\",\"username\":\"samanazad1\",\"email\":\"samanazadd23@gmail.com\",\"commits\":1,\"url\":\"https://github.com/samanazad1\"}],\"changelog\":[{\"hash\":\"35b47d41a44a82a7074305f3a749ae57a58cd1ce\",\"time\":1760303576000,\"email\":\"samanazadd23@gmail.com\",\"author\":\"samanazad1\",\"message\":\"Migrate to VuePress: Add docs folder, update dependencies and scripts\"}]},\"filePathRelative\":\"skills/README.md\"}")
export { comp, data }

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updatePageData) {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ data }) => {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  })
}
