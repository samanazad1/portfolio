<template>
  <section id="about" class="about">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">About Me</h2>
        <p class="section-subtitle">Get to know me better</p>
      </div>
      <div class="about-content">
        <div class="about-image">
          <div class="image-wrapper">
            <div class="profile-container">
              <img src="/images/about-photo.jpg" alt="Saman Azad - About" class="about-img">
            </div>
          </div>
        </div>
        <div class="about-text">
          <h3>{{ personalTitle }}</h3>
          <p>{{ description }}</p>
          <div class="about-details">
            <div class="detail-item">
              <strong>Experience:</strong> {{ experience }}
            </div>
            <div class="detail-item">
              <strong>Projects Completed:</strong> {{ projectsCount }}
            </div>
            <div class="detail-item">
              <strong>Location:</strong> {{ location }}
            </div>
            <div class="detail-item">
              <strong>Email:</strong> {{ email }}
            </div>
          </div>
          <div class="about-buttons">
            <a :href="resumeLink" class="btn btn-primary" download>Download CV</a>
            <a href="#contact" class="btn btn-secondary">Contact Me</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      personalTitle: 'Passionate Mobile Developer & UI/UX Enthusiast',
      description: `I'm a dedicated mobile app developer with expertise in Flutter and Swift development since September 2023. I specialize in creating cross-platform applications with Flutter and native iOS apps with SwiftUI. Having worked on 7 mobile applications, my passion lies in crafting beautiful, performant mobile experiences with clean architecture patterns like BLoC and Riverpod. When I'm not coding, you can find me exploring new mobile development trends, contributing to open-source Flutter packages, or designing intuitive user interfaces.`,
      experience: '2+ Years (Since Sep 2023)',
      projectsCount: '7 Mobile Applications',
      location: 'Erbil, Kurdistan, Iraq',
      email: 'samanazadd23@gmail.com',
      resumeLink: '#'
    }
  }
}
</script>

<style scoped>
.about {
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

.about-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  align-items: center;
}

.about-image {
  display: flex;
  justify-content: center;
}

.image-wrapper {
  position: relative;
}

.profile-container {
  width: 250px;
  height: 250px;
  border-radius: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  overflow: hidden;
}

.profile-container:hover {
  transform: translateY(-10px);
  box-shadow: 0 30px 60px rgba(102, 126, 234, 0.4);
}

.about-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
}

.profile-placeholder {
  width: 250px;
  height: 250px;
  border-radius: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.1rem;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.profile-placeholder:hover {
  transform: translateY(-10px);
  box-shadow: 0 30px 60px rgba(102, 126, 234, 0.4);
}

.image-wrapper::before {
  content: '';
  position: absolute;
  top: -20px;
  left: -20px;
  right: -20px;
  bottom: -20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 30px;
  z-index: -1;
  opacity: 0.1;
}

.about-text h3 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
}

.about-text p {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 2rem;
}

.about-details {
  margin-bottom: 2.5rem;
}

.detail-item {
  margin-bottom: 1rem;
  font-size: 1rem;
  color: #555;
}

.detail-item strong {
  color: #2c3e50;
  margin-right: 0.5rem;
}

.about-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.8rem 2rem;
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

.btn-secondary {
  background: transparent;
  color: #3498db;
  border: 2px solid #3498db;
}

.btn-secondary:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(52, 152, 219, 0.3);
}

/* Mobile styles */
@media (max-width: 768px) {
  .about {
    padding: 3rem 0;
  }

  .about-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .section-title {
    font-size: 2rem;
  }

  .about-text h3 {
    font-size: 1.5rem;
  }

  .profile-placeholder {
    width: 200px;
    height: 200px;
  }

  .btn {
    padding: 0.7rem 1.5rem;
    font-size: 0.9rem;
  }
}
</style>
