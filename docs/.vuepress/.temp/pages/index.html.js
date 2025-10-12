import comp from "/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/index.html.vue"
const data = JSON.parse("{\"path\":\"/\",\"title\":\"\",\"lang\":\"en-US\",\"frontmatter\":{\"home\":true,\"heroImage\":\"/me.jpeg\",\"heroText\":\"Saman Azad\",\"tagline\":\"Mobile App Developer\",\"actions\":[{\"text\":\"About Me\",\"link\":\"/about/\",\"type\":\"primary\"},{\"text\":\"Get In Touch\",\"link\":\"/contact/\",\"type\":\"secondary\"}],\"features\":[{\"title\":\"Flutter Development\",\"details\":\"Expert in creating cross-platform mobile applications with Flutter and Dart, using state management patterns like BLoC and Riverpod.\"},{\"title\":\"iOS Development\",\"details\":\"Proficient in native iOS development with Swift and SwiftUI, creating beautiful and performant applications for Apple platforms.\"},{\"title\":\"UI/UX Design\",\"details\":\"Passionate about creating intuitive and beautiful user interfaces that provide excellent user experiences.\"}],\"footer\":\"Made with ❤️ by Saman Azad\"},\"git\":{\"updatedTime\":1760303576000,\"contributors\":[{\"name\":\"samanazad1\",\"username\":\"samanazad1\",\"email\":\"samanazadd23@gmail.com\",\"commits\":1,\"url\":\"https://github.com/samanazad1\"}],\"changelog\":[{\"hash\":\"35b47d41a44a82a7074305f3a749ae57a58cd1ce\",\"time\":1760303576000,\"email\":\"samanazadd23@gmail.com\",\"author\":\"samanazad1\",\"message\":\"Migrate to VuePress: Add docs folder, update dependencies and scripts\"}]},\"filePathRelative\":\"README.md\"}")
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
