<template>
  <div class="homepage-config">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>主页排布样式配置</span>
          <el-button type="primary" @click="saveConfig">保存更改</el-button>
        </div>
      </template>

      <el-form :model="form" label-width="120px">
        <el-form-item label="布局样式">
          <el-radio-group v-model="form.layoutType">
            <el-radio label="type1">样式一：公司名 + 副标题 + 产品 + 简介</el-radio>
            <el-radio label="type2">样式二：滚动图片 + 产品 + 简介</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-divider />

        <!-- Type 1 Specific Config -->
        <div v-if="form.layoutType === 'type1'">
          <h3>样式一配置</h3>
          <el-form-item label="公司名(全名)">
            <el-input v-model="form.heroTitle" />
          </el-form-item>
          <el-form-item label="副标题">
            <el-input v-model="form.heroSubtitle" />
          </el-form-item>
        </div>

        <!-- Type 2 Specific Config -->
        <div v-if="form.layoutType === 'type2'">
          <h3>样式二配置 (滚动图片)</h3>
          <div v-for="(img, index) in form.carouselImages" :key="index" class="carousel-item-editor">
            <div class="carousel-header">
              <span>图片 {{ index + 1 }}</span>
              <el-button type="danger" link @click="removeImage(index)">删除</el-button>
            </div>
            <el-form-item label="图片链接">
              <div style="display: flex; gap: 10px; width: 100%;">
                <el-input v-model="img.url" placeholder="输入链接或使用上传按钮" />
                <el-upload
                  action="/api/upload"
                  :show-file-list="false"
                  :on-success="(res) => handleCarouselUploadSuccess(res, index)"
                  :before-upload="beforeUpload"
                >
                  <el-button type="primary">上传</el-button>
                </el-upload>
              </div>
            </el-form-item>
            <el-form-item label="配文">
              <el-input v-model="img.text" />
            </el-form-item>
            <el-divider border-style="dashed" />
          </div>
          <el-button type="primary" plain style="margin-left: 120px; margin-bottom: 20px;" @click="addImage">
            添加图片
          </el-button>
        </div>

        <el-divider />

        <!-- Common Config -->
        <h3>公共配置</h3>
        <el-form-item label="公司简介">
          <el-input
            v-model="form.companyIntro"
            type="textarea"
            :rows="6"
            placeholder="请输入公司简介"
          />
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useMainStore } from '@/stores'
import { ElMessage } from 'element-plus'

const store = useMainStore()
const form = reactive({
  layoutType: 'type1',
  heroTitle: '',
  heroSubtitle: '',
  companyIntro: '',
  carouselImages: []
})

onMounted(() => {
  // Load data from store
  form.layoutType = store.homepageConfig.layoutType
  form.heroTitle = store.homepageConfig.heroTitle
  form.heroSubtitle = store.homepageConfig.heroSubtitle
  form.companyIntro = store.homepageConfig.companyIntro
  // Deep copy for array/objects to avoid direct mutation reference issues
  form.carouselImages = JSON.parse(JSON.stringify(store.homepageConfig.carouselImages))
})

const addImage = () => {
  form.carouselImages.push({ url: '', text: '' })
}

const removeImage = (index) => {
  form.carouselImages.splice(index, 1)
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

const handleCarouselUploadSuccess = (response, index) => {
  if (response.url) {
    form.carouselImages[index].url = response.url
    ElMessage.success('上传成功')
  } else {
    ElMessage.error('上传失败')
  }
}

const saveConfig = () => {
  // Update store
  store.homepageConfig.layoutType = form.layoutType
  store.homepageConfig.heroTitle = form.heroTitle
  store.homepageConfig.heroSubtitle = form.heroSubtitle
  store.homepageConfig.companyIntro = form.companyIntro
  store.homepageConfig.carouselImages = JSON.parse(JSON.stringify(form.carouselImages))
  
  store.saveConfig()
  
  ElMessage.success('主页配置已保存')
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.carousel-item-editor {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 10px;
}
.carousel-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-left: 120px; /* align with label width roughly */
}
</style>
