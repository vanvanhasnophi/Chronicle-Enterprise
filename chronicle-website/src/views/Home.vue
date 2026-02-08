<template>
  <div>
    <Navbar />
    <div class="home">
      <!-- Type 1: Text Hero -->
      <section v-if="homepageConfig.layoutType === 'type1'" class="hero">
        <div class="hero-content">
          <h1 class="hero-title">{{ homepageConfig.heroTitle }}</h1>
          <p class="hero-subtitle">{{ homepageConfig.heroSubtitle }}</p>
          <div class="hero-buttons">
            <router-link to="/products" class="btn btn-primary">查看产品</router-link>
            <router-link to="/contact" class="btn btn-secondary">联系我们</router-link>
          </div>
        </div>
      </section>

      <!-- Type 2: Carousel Hero -->
      <div v-else-if="homepageConfig.layoutType === 'type2'" class="home-carousel">
        <el-carousel height="600px">
          <el-carousel-item v-for="(item, index) in homepageConfig.carouselImages" :key="index">
            <div class="carousel-content" :style="{ backgroundImage: 'url(' + item.url + ')' }">
              <div class="carousel-text" v-if="item.text">
                <h2>{{ item.text }}</h2>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>

      <!-- Feature/Intro Section (Company Intro) -->
      <section class="company-intro">
        <div class="container">
          <h2 class="section-title">公司简介</h2>
          <div class="intro-content">
            <p>{{ homepageConfig.companyIntro }}</p>
          </div>
        </div>
      </section>

      <section class="products-preview">
        <div class="container">
          <h2 class="section-title">精选产品</h2>
          <div class="product-grid">
            <div v-for="product in products.slice(0, 3)" :key="product.id" class="product-card">
              <img :src="product.image" :alt="product.title" class="product-image">
              <h3>{{ product.title }}</h3>
              <p>{{ product.description }}</p>
            </div>
          </div>
          <div class="text-center">
            <router-link to="/products" class="btn btn-primary">查看全部产品</router-link>
          </div>
        </div>
      </section>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'
import Navbar from '@/components/frontend/Navbar.vue'
import Footer from '@/components/frontend/Footer.vue'

const store = useMainStore()
const { products, homepageConfig } = storeToRefs(store)
</script>

<style scoped>
.hero {
  background: #ffffff;
  color: #333;
  padding: 8rem 2rem;
  text-align: center;
}
/* ... existing styles ... */
.company-intro {
  background: #f9f9f9;
  padding: 4rem 0;
}

.intro-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
  white-space: pre-wrap; /* Preserve line breaks */
}

/* Carousel Styles */
.home-carousel {
  margin-bottom: 2rem;
}

.carousel-content {
  height: 100%;
  width: 100%;
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.carousel-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4); /* Overlay for readability */
}

.carousel-text {
  position: relative;
  z-index: 1;
  color: white;
  text-align: center;
}

.carousel-text h2 {
  font-size: 3rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 1rem;
  animation: fadeInUp 1s;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  animation: fadeInUp 1s 0.2s both;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  animation: fadeInUp 1s 0.4s both;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  display: inline-block;
}

.btn-primary {
  background: #333;
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  background: #000;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.btn-secondary {
  background: transparent;
  color: #333;
  border: 2px solid #333;
}

.btn-secondary:hover {
  background: #333;
  color: white;
}

.features,
.products-preview {
  padding: 4rem 2rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #2c3e50;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  margin-bottom: 1rem;
  color: #667eea;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.product-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-card h3 {
  padding: 1rem;
  color: #667eea;
}

.product-card p {
  padding: 0 1rem 1rem;
  color: #666;
}

.text-center {
  text-align: center;
  margin-top: 2rem;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
