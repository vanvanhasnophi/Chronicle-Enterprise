<template>
  <div>
    <Navbar />
    <div class="contact-page">
      <section class="page-header">
        <h1>联系我们</h1>
        <p>我们期待与您合作</p>
      </section>

      <div class="container">
        <div class="contact-content">
          <div class="contact-info">
            <h2>联系信息</h2>
            <div class="info-item">
              <strong>公司名称：</strong>
              <span>{{ contactInfo.company }}</span>
            </div>
            <div class="info-item">
              <strong>地址：</strong>
              <span>{{ contactInfo.address }}</span>
            </div>
            <div class="info-item">
              <strong>电话：</strong>
              <span>{{ contactInfo.phone }}</span>
            </div>
            <div class="info-item">
              <strong>邮箱：</strong>
              <span>{{ contactInfo.email }}</span>
            </div>
            <div class="info-item">
              <strong>工作时间：</strong>
              <span>{{ contactInfo.workingHours }}</span>
            </div>
          </div>

          <div class="contact-form-section">
            <h2>发送消息</h2>
            <form @submit.prevent="handleSubmit" class="contact-form">
              <div class="form-group">
                <label>姓名：</label>
                <input v-model="form.name" type="text" required>
              </div>
              <div class="form-group">
                <label>邮箱：</label>
                <input v-model="form.email" type="email" required>
              </div>
              <div class="form-group">
                <label>主题：</label>
                <input v-model="form.subject" type="text" required>
              </div>
              <div class="form-group">
                <label>消息：</label>
                <textarea v-model="form.message" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">发送消息</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import Navbar from '@/components/frontend/Navbar.vue'
import Footer from '@/components/frontend/Footer.vue'

const store = useMainStore()
const { contactInfo } = storeToRefs(store)

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const handleSubmit = () => {
  ElMessage.success('感谢您的留言！我们会尽快回复您。')
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}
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

.contact-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 3rem;
}

.contact-info,
.contact-form-section {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.contact-info h2,
.contact-form-section h2 {
  color: #667eea;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.info-item {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
}

.info-item strong {
  color: #667eea;
  margin-bottom: 0.5rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}
</style>
