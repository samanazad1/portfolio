<template>
  <div id="app">
    <HeaderNav />
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
    <footer class="footer">
      <div class="footer-content">
        <p>&copy; {{ currentYear }} Saman Abdulrahman. All rights reserved.</p>
        <p>Built with ❤️ using Vue.js</p>
      </div>
    </footer>
  </div>
</template>

<script>
import HeaderNav from './components/Header.vue'
import HeroSection from './components/Hero.vue'
import AboutSection from './components/About.vue'
import SkillsSection from './components/Skills.vue'
// import ProjectsSection from './components/Projects.vue'
import ContactSection from './components/Contact.vue'

export default {
  name: 'App',
  components: {
    HeaderNav,
    HeroSection,
    AboutSection,
    SkillsSection,
    // ProjectsSection,
    ContactSection
  },
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  line-height: 1.6;
}

html {
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
}

main {
  padding-top: 70px; /* Account for fixed header */
}

.footer {
  background: #2c3e50;
  color: white;
  padding: 2rem 0;
  text-align: center;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
}

.footer-content p {
  margin-bottom: 0.5rem;
}

.footer-content p:last-child {
  margin-bottom: 0;
  opacity: 0.8;
}

/* Global utilities */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
}

/* Responsive design */
@media (max-width: 768px) {
  main {
    padding-top: 60px;
  }
  
  .footer {
    padding: 1.5rem 0;
  }
  
  .footer-content p {
    font-size: 0.9rem;
  }
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #3498db;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #2980b9;
}

/* Selection styling */
::selection {
  background: #3498db;
  color: white;
}

::-moz-selection {
  background: #3498db;
  color: white;
}
</style>
