export const siteData = JSON.parse("{\"base\":\"/portfolio/\",\"lang\":\"en-US\",\"title\":\"Saman Azad - Portfolio\",\"description\":\"Mobile App Developer specializing in Flutter and Swift\",\"head\":[[\"link\",{\"rel\":\"icon\",\"href\":\"/portfolio/favicon.ico\"}]],\"locales\":{}}")

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateSiteData) {
    __VUE_HMR_RUNTIME__.updateSiteData(siteData)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ siteData }) => {
    __VUE_HMR_RUNTIME__.updateSiteData(siteData)
  })
}
