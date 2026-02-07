<template>
  <div class="analytics">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="stats-card">
          <el-statistic title="总访问量" :value="analytics.totalVisits">
            <template #prefix>
              <el-icon><View /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="stats-card">
          <el-statistic title="今日访问" :value="analytics.todayVisits">
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="stats-card">
          <el-statistic title="页面浏览量" :value="analytics.pageViews">
            <template #prefix>
              <el-icon><Document /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px;">
      <template #header>
        <div class="card-header">
          <span>访问记录</span>
          <el-button @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="visitorsList" style="width: 100%" max-height="500">
        <el-table-column type="index" label="#" width="60" />
        <el-table-column prop="page" label="访问页面" />
        <el-table-column prop="time" label="访问时间" width="200" />
      </el-table>
    </el-card>

    <el-card style="margin-top: 20px;">
      <template #header>
        <span>页面访问分布</span>
      </template>
      <div class="page-stats">
        <div v-for="(count, page) in pageStats" :key="page" class="page-stat-item">
          <div class="page-stat-label">{{ page }}</div>
          <el-progress :percentage="getPercentage(count)" :color="getColor(count)" />
          <div class="page-stat-count">{{ count }} 次访问</div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { View, User, Document, Refresh } from '@element-plus/icons-vue'

const store = useMainStore()
const { analytics } = storeToRefs(store)

const visitorsList = computed(() => {
  return analytics.value.visitors.slice().reverse().map(v => ({
    page: v.page,
    time: new Date(v.timestamp).toLocaleString('zh-CN')
  }))
})

const pageStats = computed(() => {
  const stats = {}
  analytics.value.visitors.forEach(v => {
    stats[v.page] = (stats[v.page] || 0) + 1
  })
  return stats
})

const getPercentage = (count) => {
  const total = analytics.value.visitors.length
  return total > 0 ? Math.round((count / total) * 100) : 0
}

const getColor = (count) => {
  if (count > 30) return '#67c23a'
  if (count > 15) return '#e6a23c'
  return '#409eff'
}

const refreshData = () => {
  ElMessage.success('数据已刷新')
}
</script>

<style scoped>
.analytics {
  width: 100%;
}

.stats-card {
  text-align: center;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-stats {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-stat-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.page-stat-label {
  font-weight: 500;
  color: #2c3e50;
}

.page-stat-count {
  font-size: 0.9rem;
  color: #909399;
}
</style>
