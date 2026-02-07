import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './style.css'
import App from './App.vue'
import router from './router'
import { useMainStore } from './stores'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(ElementPlus)

// 初始化数据
const store = useMainStore()
store.loadFromLocalStorage()

// 追踪访问
router.afterEach(() => {
  store.trackVisit()
})

app.mount('#app')
