<template>
  <section id="skills" class="skills">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Skills & Technologies</h2>
        <p class="section-subtitle">My mobile development expertise</p>
      </div>
      <div class="skills-content">
        <div class="skills-categories">
          <div class="skill-category">
            <h3>Mobile Technologies</h3>
            <div class="skills-grid">
              <div 
                v-for="skill in frontendSkills" 
                :key="skill.name"
                class="skill-item"
                :class="{ active: skill.featured }"
              >
                <div class="skill-icon">
                  <img :src="skill.icon" :alt="skill.name + ' icon'" />
                </div>
                <div class="skill-info">
                  <h4>{{ skill.name }}</h4>
                  <div class="skill-bar">
                    <div 
                      class="skill-progress" 
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                  <span class="skill-percentage">{{ skill.level }}%</span>
                </div>
              </div>
            </div>
          </div>

          <div class="skill-category">
            <h3>State Management & Backend</h3>
            <div class="skills-grid">
              <div 
                v-for="skill in backendSkills" 
                :key="skill.name"
                class="skill-item"
                :class="{ active: skill.featured }"
              >
                <div class="skill-icon">
                  <img :src="skill.icon" :alt="skill.name + ' icon'" />
                </div>
                <div class="skill-info">
                  <h4>{{ skill.name }}</h4>
                  <div class="skill-bar">
                    <div 
                      class="skill-progress" 
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                  <span class="skill-percentage">{{ skill.level }}%</span>
                </div>
              </div>
            </div>
          </div>

          <div class="skill-category">
            <h3>Development Tools</h3>
            <div class="skills-grid">
              <div 
                v-for="skill in toolsSkills" 
                :key="skill.name"
                class="skill-item"
                :class="{ active: skill.featured }"
              >
                <div class="skill-icon">
                  <img :src="skill.icon" :alt="skill.name + ' icon'" />
                </div>
                <div class="skill-info">
                  <h4>{{ skill.name }}</h4>
                  <div class="skill-bar">
                    <div 
                      class="skill-progress" 
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                  <span class="skill-percentage">{{ skill.level }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SkillsSection',
  data() {
    return {
      frontendSkills: [
        { name: 'Flutter', level: 90, icon: require('@/assets/flutter-icon.png'), featured: true },
        { name: 'Dart', level: 90, icon: require('@/assets/dart.png'), featured: true },
        // { name: 'Swift', level: 85, icon: require('@/assets/swift.png'), featured: true },
        { name: 'SwiftUI', level: 80, icon: require('@/assets/swift.png'), featured: true },
        // { name: 'UIKit', level: 75, icon: require('@/assets/swift.png'), featured: false },
        // { name: 'Material Design', level: 85, icon: '🎨', featured: false }
      ],
      backendSkills: [
        { name: 'BLoC Pattern', level: 85, icon: require('@/assets/flutter-icon.png'), featured: true },
        { name: 'Riverpod', level: 80, icon: require('@/assets/flutter-icon.png'), featured: true },
        { name: 'Provider', level: 75, icon: require('@/assets/flutter-icon.png'), featured: false },
        { name: 'Firebase', level: 80, icon: require('@/assets/firebase.png'), featured: true },
        { name: 'Core Data', level: 70, icon: require('@/assets/core.png'), featured: false },
        { name: 'REST APIs', level: 85, icon:require('@/assets/api.png'), featured: false }
      ],
      toolsSkills: [
        { name: 'Xcode', level: 85, icon: require('@/assets/Xcode.png'), featured: true },
        { name: 'Android Studio', level: 80, icon: require('@/assets/android.png'), featured: true },
        { name: 'VS Code', level: 90, icon: require('@/assets/vscode.png'), featured: false },
        { name: 'Git', level: 85, icon: require('@/assets/git.png'), featured: false },
        // { name: 'Figma', level: 80, icon: '🎨', featured: false },
        { name: 'TestFlight', level: 75, icon: require('@/assets/Xcode.png'), featured: false }
      ]
    }
  }
}
</script>

<style scoped>
.skills {
  padding: 5rem 0;
  background: white;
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

.skills-categories {
  display: grid;
  gap: 3rem;
}

.skill-category h3 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
  position: relative;
}

.skill-category h3::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 2px;
  background: #3498db;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.skill-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  background: white;
}

.skill-item.active {
  border-color: #3498db;
  background: white;
  box-shadow: 0 5px 20px rgba(52, 152, 219, 0.1);
}

.skill-icon {
  font-size: 2rem;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.skill-icon img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.skill-info {
  flex: 1;
}

.skill-info h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.1rem;
}

.skill-bar {
  height: 8px;
  background: #ecf0f1;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, #3498db, #2980b9);
  border-radius: 4px;
  transition: width 1s ease-in-out;
  position: relative;
}

.skill-progress::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

.skill-percentage {
  font-size: 0.9rem;
  color: #7f8c8d;
  font-weight: 600;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Mobile styles */
@media (max-width: 768px) {
  .skills {
    padding: 3rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }

  .skill-item {
    padding: 1rem;
  }

  .skill-icon {
    font-size: 1.5rem;
    width: 40px;
    height: 40px;
  }
}
</style>
