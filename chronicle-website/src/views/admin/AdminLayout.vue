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
          background-color="#ffffff"
          text-color="#333"
          active-text-color="#000"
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
          <el-menu-item index="/admin/homepage">
            <el-icon><EditPen /></el-icon>
            <span>主页管理</span>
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
              <el-button text @click="openPasswordDialog">
                <el-icon><Lock /></el-icon>
                修改密码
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
    
    <el-dialog
      v-model="showPasswordDialog"
      title="修改密码"
      width="400px"
    >
      <el-form label-width="80px">
        <el-form-item label="原密码">
          <el-input v-model="passwordForm.oldPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="passwordForm.newPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showPasswordDialog = false">取消</el-button>
          <el-button type="primary" @click="handleChangePassword">确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMainStore } from '@/stores'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Monitor, Box, Phone, DataAnalysis, Link, SwitchButton, Lock, EditPen } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const store = useMainStore()

const currentRoute = computed(() => route.path)

// 修改密码相关
const showPasswordDialog = ref(false)
const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const openPasswordDialog = () => {
  passwordForm.value = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  }
  showPasswordDialog.value = true
}

const handleChangePassword = async () => {
  if (!passwordForm.value.oldPassword || !passwordForm.value.newPassword || !passwordForm.value.confirmPassword) {
    ElMessage.warning('请填写所有字段')
    return
  }
  
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }
  
  if (passwordForm.value.newPassword.length < 6) {
    ElMessage.warning('新密码长度不能少于6位')
    return
  }
  
  try {
    const success = await store.changePassword(passwordForm.value.oldPassword, passwordForm.value.newPassword)
    if (success) {
      ElMessage.success('密码修改成功，请重新登录')
      showPasswordDialog.value = false
      store.logout()
      router.push('/admin/login')
    } else {
      ElMessage.error('原密码错误')
    }
  } catch (error) {
    ElMessage.error('修改失败')
  }
}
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
  background-color: #ffffff;
  color: #333;
  border-right: 1px solid #e4e7ed;
}

.logo {
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid #e4e7ed;
  margin-bottom: 1rem;
}

.logo h2 {
  color: #333;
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
