<template>
  <div class="admin-layout">
    <el-container>
      <el-aside width="250px">
        <div class="logo">
          <h2>Chronicle</h2>
          <p>管理后台</p>
        </div>
        <el-menu
          :default-active="currentRoute"
          router
          background-color="#2c3e50"
          text-color="#fff"
          active-text-color="#64b5f6"
        >
          <el-menu-item index="/admin/dashboard">
            <el-icon><Monitor /></el-icon>
            <span>控制台</span>
          </el-menu-item>
          <el-menu-item index="/admin/products">
            <el-icon><Box /></el-icon>
            <span>产品管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/contact">
            <el-icon><Phone /></el-icon>
            <span>联系信息</span>
          </el-menu-item>
          <el-menu-item index="/admin/analytics">
            <el-icon><DataAnalysis /></el-icon>
            <span>流量统计</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-container>
        <el-header>
          <div class="header-content">
            <h3>{{ pageTitle }}</h3>
            <div class="header-actions">
              <el-button text @click="goToFrontend">
                <el-icon><Link /></el-icon>
                访问前台
              </el-button>
              <el-button type="danger" @click="handleLogout">
                <el-icon><SwitchButton /></el-icon>
                退出登录
              </el-button>
            </div>
          </div>
        </el-header>

        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMainStore } from '@/stores'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Monitor, Box, Phone, DataAnalysis, Link, SwitchButton } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const store = useMainStore()

// 检查认证状态
if (!store.isAuthenticated) {
  router.push('/admin/login')
}

const currentRoute = computed(() => route.path)

const pageTitle = computed(() => {
  const titles = {
    '/admin/dashboard': '控制台',
    '/admin/products': '产品管理',
    '/admin/contact': '联系信息管理',
    '/admin/analytics': '流量统计'
  }
  return titles[route.path] || '管理后台'
})

const goToFrontend = () => {
  router.push('/')
}

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出登录吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.logout()
    ElMessage.success('已退出登录')
    router.push('/admin/login')
  }).catch(() => {})
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
}

.el-container {
  height: 100%;
}

.el-aside {
  background-color: #2c3e50;
  color: #fff;
}

.logo {
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 1rem;
}

.logo h2 {
  color: #64b5f6;
  margin: 0;
  font-size: 1.5rem;
}

.logo p {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  opacity: 0.8;
}

.el-header {
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-content h3 {
  margin: 0;
  color: #2c3e50;
}

.header-actions {
  display: flex;
  gap: 1rem;
}

.el-main {
  background: #f0f2f5;
  padding: 2rem;
}

:deep(.el-menu-item.is-active) {
  background-color: rgba(100, 181, 246, 0.2) !important;
}

:deep(.el-menu-item:hover) {
  background-color: rgba(100, 181, 246, 0.1) !important;
}
</style>
