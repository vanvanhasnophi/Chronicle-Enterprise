<template>
  <div class="product-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>产品列表</span>
          <el-button type="primary" @click="showAddDialog">
            <el-icon><Plus /></el-icon>
            添加产品
          </el-button>
        </div>
      </template>

      <el-table :data="products" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="图片" width="120">
          <template #default="scope">
            <img :src="scope.row.image" alt="" style="width: 80px; height: 60px; object-fit: cover; border-radius: 5px;">
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="description" label="描述" />
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button size="small" @click="editProduct(scope.row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="deleteProduct(scope.row.id)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="form.title" placeholder="请输入产品标题" />
        </el-form-item>
        <el-form-item label="图片链接">
          <div style="display: flex; gap: 10px; margin-bottom: 10px;">
            <el-input v-model="form.image" placeholder="请输入图片链接或上传" />
            <el-upload
              action="/api/upload"
              :show-file-list="false"
              :on-success="handleUploadSuccess"
              :before-upload="beforeUpload"
            >
              <el-button type="primary">上传</el-button>
            </el-upload>
          </div>
          <div v-if="form.image" style="margin-top: 10px;">
            <img :src="form.image" alt="预览" style="max-width: 100%; max-height: 200px; border-radius: 5px;">
          </div>
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入产品描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveProduct">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '@/stores'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'

const store = useMainStore()
const { products } = storeToRefs(store)

const dialogVisible = ref(false)
const dialogTitle = ref('添加产品')
const editingId = ref(null)

const form = ref({
  title: '',
  image: '',
  description: ''
})

const showAddDialog = () => {
  dialogTitle.value = '添加产品'
  editingId.value = null
  form.value = {
    title: '',
    image: '',
    description: ''
  }
  dialogVisible.value = true
}

const editProduct = (product) => {
  dialogTitle.value = '编辑产品'
  editingId.value = product.id
  form.value = {
    title: product.title,
    image: product.image,
    description: product.description
  }
  dialogVisible.value = true
}

const handleUploadSuccess = (response) => {
  if (response.url) {
    form.value.image = response.url
    ElMessage.success('上传成功')
  } else {
    ElMessage.error('上传失败')
  }
}

const beforeUpload = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('图片必须是 JPG 或 PNG 格式!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 5) {
    ElMessage.error('图片大小不能超过 5MB!')
    return false
  }
  return true
}

const saveProduct = () => {
  if (!form.value.title || !form.value.image || !form.value.description) {
    ElMessage.warning('请填写完整信息')
    return
  }

  if (editingId.value) {
    store.updateProduct(editingId.value, form.value)
    ElMessage.success('产品更新成功')
  } else {
    store.addProduct(form.value)
    ElMessage.success('产品添加成功')
  }

  dialogVisible.value = false
}

const deleteProduct = (id) => {
  ElMessageBox.confirm('确定要删除这个产品吗?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.deleteProduct(id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.product-management {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
