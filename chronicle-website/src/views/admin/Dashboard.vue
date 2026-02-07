<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-icon" style="background: #64b5f6;">
              <el-icon size="40"><View /></el-icon>
            </div>
            <div class="stats-info">
              <p class="stats-label">总访问量</p>
              <h2 class="stats-value">{{ analytics.totalVisits }}</h2>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-icon" style="background: #4caf50;">
              <el-icon size="40"><User /></el-icon>
            </div>
            <div class="stats-info">
              <p class="stats-label">今日访问</p>
              <h2 class="stats-value">{{ analytics.todayVisits }}</h2>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-icon" style="background: #ff9800;">
              <el-icon size="40"><Document /></el-icon>
            </div>
            <div class="stats-info">
              <p class="stats-label">页面浏览量</p>
              <h2 class="stats-value">{{ analytics.pageViews }}</h2>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-icon" style="background: #9c27b0;">
              <el-icon size="40"><Box /></el-icon>
            </div>
            <div class="stats-info">
              <p class="stats-label">产品数量</p>
              <h2 class="stats-value">{{ products.length }}</h2>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>快速操作</span>
            </div>
          </template>
          <div class="quick-actions">
            <el-button type="primary" @click="$router.push('/admin/products')">
              <el-icon><Plus /></el-icon>
              添加产品
            </el-button>
            <el-button type="success" @click="$router.push('/admin/contact')">
              <el-icon><Edit /></el-icon>
              编辑联系信息
            </el-button>
            <el-button type="info" @click="$router.push('/admin/analytics')">
              <el-icon><DataAnalysis /></el-icon>
              查看统计
            </el-button>
            <el-button @click="$router.push('/')">
              <el-icon><Link /></el-icon>
              访问前台
            </el-button>
          </div>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>最近访问记录</span>
            </div>
          </template>
          <el-table :data="recentVisitors" style="width: 100%" max-height="300">
            <el-table-column prop="page" label="页面" />
            <el-table-column prop="time" label="时间" width="180" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row style="margin-top: 20px;">
      <el-col :span="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>系统信息</span>
            </div>
          </template>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="系统名称">Chronicle Enterprise</el-descriptions-item>
            <el-descriptions-item label="版本">v1.0.0</el-descriptions-item>
            <el-descriptions-item label="框架">Vue 3 + Vite + Element Plus</el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag type="success">运行中</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'
import { View, User, Document, Box, Plus, Edit, DataAnalysis, Link } from '@element-plus/icons-vue'

const store = useMainStore()
const { analytics, products } = storeToRefs(store)

const recentVisitors = computed(() => {
  return analytics.value.visitors.slice(-10).reverse().map(v => ({
    page: v.page,
    time: new Date(v.timestamp).toLocaleString('zh-CN')
  }))
})
</script>

<style scoped>
.dashboard {
  width: 100%;
}

.stats-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.stats-card:hover {
  transform: translateY(-5px);
}

.stats-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stats-icon {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.stats-info {
  flex: 1;
}

.stats-label {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.stats-value {
  margin: 0.5rem 0 0;
  font-size: 28px;
  font-weight: bold;
  color: #2c3e50;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
