import comp from "/Users/saman/development/my-portfolio/docs/.vuepress/.temp/pages/index.html.vue"
const data = JSON.parse("{\"path\":\"/\",\"title\":\"\",\"lang\":\"en-US\",\"frontmatter\":{\"home\":true,\"heroImage\":\"/me.jpeg\",\"heroText\":\"Saman Azad\",\"tagline\":\"Mobile App Developer\",\"actions\":[{\"text\":\"View My Work\",\"link\":\"/projects/\",\"type\":\"primary\"},{\"text\":\"Get In Touch\",\"link\":\"/contact/\",\"type\":\"secondary\"}],\"features\":[{\"title\":\"Flutter Development\",\"details\":\"Expert in creating cross-platform mobile applications with Flutter and Dart, using state management patterns like BLoC and Riverpod.\"},{\"title\":\"iOS Development\",\"details\":\"Proficient in native iOS development with Swift and SwiftUI, creating beautiful and performant applications for Apple platforms.\"},{\"title\":\"UI/UX Design\",\"details\":\"Passionate about creating intuitive and beautiful user interfaces that provide excellent user experiences.\"}],\"footer\":\"Made with ❤️ by Saman Azad\"},\"git\":{},\"filePathRelative\":\"README.md\"}")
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
