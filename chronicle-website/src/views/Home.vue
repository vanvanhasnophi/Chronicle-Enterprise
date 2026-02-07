<template>
  <div>
    <Navbar />
    <div class="home">
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到 Chronicle Enterprise</h1>
          <p class="hero-subtitle">打造卓越企业解决方案</p>
          <div class="hero-buttons">
            <router-link to="/products" class="btn btn-primary">查看产品</router-link>
            <router-link to="/contact" class="btn btn-secondary">联系我们</router-link>
          </div>
        </div>
      </section>

      <section class="features">
        <div class="container">
          <h2 class="section-title">为什么选择我们</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon">🚀</div>
              <h3>高效创新</h3>
              <p>持续创新，为客户提供最前沿的技术解决方案</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">💎</div>
              <h3>品质保证</h3>
              <p>严格的质量控制，确保每个产品都达到最高标准</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🤝</div>
              <h3>贴心服务</h3>
              <p>专业的客户服务团队，随时为您提供支持</p>
            </div>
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
const { products } = storeToRefs(store)
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8rem 2rem;
  text-align: center;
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
  background: white;
  color: #667eea;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #667eea;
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
