import { webpackBundler } from '@vuepress/bundler-webpack'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  lang: 'en-US',
  title: 'Saman Azad - Portfolio',
  description: 'Mobile App Developer specializing in Flutter and Swift',
  base: '/portfolio/',
  
  bundler: webpackBundler(),
  
  theme: defaultTheme({
    logo: '/images/logo.png',
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Skills', link: '/skills/' },
      { text: 'Contact', link: '/contact/' },
    ],
    sidebar: false,
    repo: 'samanazad1/portfolio',
    editLink: false,
  }),
  
  head: [
    ['link', { rel: 'icon', href: '/portfolio/favicon.ico' }]
  ],
})
