<template>
  <div>
    <Navbar />
    <div class="products-page">
      <section class="page-header">
        <h1>产品展示</h1>
        <p>探索我们的创新产品系列</p>
      </section>

      <div class="container">
        <div class="product-grid">
          <div v-for="product in products" :key="product.id" class="product-card">
            <img :src="product.image" :alt="product.title" class="product-image">
            <div class="product-content">
              <h3>{{ product.title }}</h3>
              <p>{{ product.description }}</p>
            </div>
          </div>
        </div>

        <div v-if="products.length === 0" class="empty-state">
          <p>暂无产品信息</p>
        </div>
      </div>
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
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.page-header p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.product-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.product-content {
  padding: 1.5rem;
}

.product-content h3 {
  color: #667eea;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.product-content p {
  color: #666;
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 4rem;
  color: #999;
  font-size: 1.2rem;
}
</style>
