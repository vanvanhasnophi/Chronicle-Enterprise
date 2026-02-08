<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>{{ contactInfo.fullName }}</h3>
          <p>{{ contactInfo.address }}</p>
        </div>
        <div class="footer-section">
          <h4>联系方式</h4>
          <p>电话: {{ contactInfo.phone }}</p>
          <p>邮箱: {{ contactInfo.email }}</p>
          <p>工作时间: {{ contactInfo.workingHours }}</p>
        </div>
        <div class="footer-section">
          <h4>快速链接</h4>
          <ul>
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/products">产品展示</router-link></li>
            <li><router-link to="/contact">联系我们</router-link></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 {{ contactInfo.fullName }}. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'

const store = useMainStore()
const { contactInfo } = storeToRefs(store)
</script>

<style scoped>
.footer {
  background: #f9f9f9;
  color: #333;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
  border-top: 1px solid #eaeaea;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3,
.footer-section h4 {
  margin-bottom: 1rem;
  color: #333;
}

.footer-section p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
}

.footer-section a {
  color: #555;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section a:hover {
  color: #000;
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #eaeaea;
}
</style>
