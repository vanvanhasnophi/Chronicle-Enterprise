<template>
  <div class="contact-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>联系信息管理</span>
          <el-button type="primary" @click="saveContact">
            <el-icon><Select /></el-icon>
            保存更改
          </el-button>
        </div>
      </template>

      <el-form :model="form" label-width="120px">
        <el-form-item label="展示名称">
          <el-input v-model="form.displayName" placeholder="请输入网站展示名称（显示在左上角）" />
        </el-form-item>

        <el-form-item label="公司全名">
          <el-input v-model="form.fullName" placeholder="请输入公司注册全名" />
        </el-form-item>

        <el-form-item label="地址">
          <el-input v-model="form.address" placeholder="请输入公司地址" />
        </el-form-item>

        <el-form-item label="联系电话">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>

        <el-form-item label="电子邮箱">
          <el-input v-model="form.email" type="email" placeholder="请输入电子邮箱" />
        </el-form-item>

        <el-form-item label="工作时间">
          <el-input v-model="form.workingHours" placeholder="请输入工作时间" />
        </el-form-item>
      </el-form>
    </el-card>

    <el-card style="margin-top: 20px;">
      <template #header>
        <span>联系信息预览</span>
      </template>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="展示名称">{{ form.displayName }}</el-descriptions-item>
        <el-descriptions-item label="公司全名">{{ form.fullName }}</el-descriptions-item>
        <el-descriptions-item label="地址">{{ form.address }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ form.phone }}</el-descriptions-item>
        <el-descriptions-item label="电子邮箱">{{ form.email }}</el-descriptions-item>
        <el-descriptions-item label="工作时间">{{ form.workingHours }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useMainStore } from '@/stores'
import { ElMessage } from 'element-plus'
import { Select } from '@element-plus/icons-vue'

const store = useMainStore()

const form = ref({
  displayName: '',
  fullName: '',
  address: '',
  phone: '',
  email: '',
  workingHours: ''
})

onMounted(() => {
  form.value = { ...store.contactInfo }
})

const saveContact = () => {
  if (!form.value.displayName || !form.value.fullName || !form.value.address || !form.value.phone || !form.value.email) {
    ElMessage.warning('请填写完整信息')
    return
  }

  store.updateContactInfo(form.value)
  ElMessage.success('联系信息保存成功')
}
</script>

<style scoped>
.contact-management {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
