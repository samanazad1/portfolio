<template>
  <section id="projects" class="projects">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">My Projects</h2>
        <p class="section-subtitle">Check out some of my mobile app projects</p>
      </div>
      <div class="projects-grid">
        <div 
          v-for="project in projects" 
          :key="project.id"
          class="project-card"
          :class="{ featured: project.featured }"
        >
          <div class="project-image">
            <div class="image-placeholder">
              <span>{{ project.name }}</span>
            </div>
            <div class="project-overlay">
              <div class="project-links">
                <a :href="project.liveUrl" target="_blank" rel="noopener" class="project-link">
                  <span>�</span> App Store
                </a>
                <a :href="project.githubUrl" target="_blank" rel="noopener" class="project-link">
                  <span>�</span> GitHub
                </a>
              </div>
            </div>
          </div>
          <div class="project-content">
            <div class="project-header">
              <h3>{{ project.name }}</h3>
              <span v-if="project.featured" class="featured-badge">Featured</span>
            </div>
            <p>{{ project.description }}</p>
            <div class="project-tech">
              <span 
                v-for="tech in project.technologies" 
                :key="tech"
                class="tech-tag"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="projects-footer">
        <a href="https://github.com/yourusername" target="_blank" class="btn btn-primary">
          View More Apps on GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  data() {
    return {
      projects: [
        {
          id: 1,
          name: 'E-Commerce Mobile App',
          description: 'A cross-platform e-commerce app built with Flutter featuring user authentication, payment integration, and real-time order tracking. Implements BLoC pattern for state management.',
          technologies: ['Flutter', 'Dart', 'BLoC', 'Firebase', 'Stripe'],
          liveUrl: '#',
          githubUrl: '#',
          featured: true
        },
        {
          id: 2,
          name: 'iOS Task Manager',
          description: 'A native iOS productivity app built with SwiftUI featuring Core Data persistence, widgets, and seamless iCloud sync across devices.',
          technologies: ['SwiftUI', 'Core Data', 'WidgetKit', 'CloudKit'],
          liveUrl: '#',
          githubUrl: '#',
          featured: true
        },
        {
          id: 3,
          name: 'Weather Forecast App',
          description: 'A beautiful weather app with animated UI, location services, and weather forecasts. Built with Flutter and custom animations.',
          technologies: ['Flutter', 'Riverpod', 'Weather API', 'Lottie'],
          liveUrl: '#',
          githubUrl: '#',
          featured: false
        },
        {
          id: 4,
          name: 'Fitness Tracker iOS',
          description: 'A comprehensive fitness tracking app with HealthKit integration, workout plans, and progress analytics built with Swift.',
          technologies: ['Swift', 'UIKit', 'HealthKit', 'Core Motion'],
          liveUrl: '#',
          githubUrl: '#',
          featured: false
        },
        {
          id: 5,
          name: 'Recipe Sharing Flutter',
          description: 'A social recipe sharing platform with photo uploads, ratings, and meal planning features. Implements clean architecture with BLoC.',
          technologies: ['Flutter', 'BLoC', 'Firebase', 'Cloud Storage'],
          liveUrl: '#',
          githubUrl: '#',
          featured: false
        },
        {
          id: 6,
          name: 'Budget Tracker SwiftUI',
          description: 'A personal finance app with expense tracking, budget goals, and spending analytics. Features beautiful charts and notifications.',
          technologies: ['SwiftUI', 'Core Data', 'Charts', 'User Notifications'],
          liveUrl: '#',
          githubUrl: '#',
          featured: false
        }
      ]
    }
  }
}
</script>

<style scoped>
.projects {
  padding: 5rem 0;
  background: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: #3498db;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin: 0;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.project-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
}

.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

.project-card.featured {
  border: 2px solid #3498db;
}

.project-card.featured::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #3498db, #2980b9);
  z-index: 1;
}

.project-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  font-weight: 600;
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-links {
  display: flex;
  gap: 1rem;
}

.project-link {
  padding: 0.5rem 1rem;
  background: white;
  color: #2c3e50;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.project-link:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
}

.project-content {
  padding: 1.5rem;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.project-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 1.3rem;
}

.featured-badge {
  background: #3498db;
  color: white;
  padding: 0.2rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.project-content p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

.projects-footer {
  text-align: center;
  margin-top: 3rem;
}

.btn {
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: #3498db;
  color: white;
}

.btn-primary:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(52, 152, 219, 0.3);
}

/* Mobile styles */
@media (max-width: 768px) {
  .projects {
    padding: 3rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .project-card {
    margin: 0 1rem;
  }

  .project-links {
    flex-direction: column;
    align-items: center;
  }

  .project-header {
    flex-direction: column;
    gap: 0.5rem;
  }

  .featured-badge {
    align-self: flex-start;
  }
}
</style>
