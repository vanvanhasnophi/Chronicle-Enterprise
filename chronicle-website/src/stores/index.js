import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    // 产品数据
    products: [
      {
        id: 1,
        title: '产品一',
        image: 'https://via.placeholder.com/400x300/4CAF50/ffffff?text=Product+1',
        description: '这是我们的第一个产品，具有优秀的性能和可靠性。'
      },
      {
        id: 2,
        title: '产品二',
        image: 'https://via.placeholder.com/400x300/2196F3/ffffff?text=Product+2',
        description: '这是我们的第二个产品，专注于创新和用户体验。'
      },
      {
        id: 3,
        title: '产品三',
        image: 'https://via.placeholder.com/400x300/FF9800/ffffff?text=Product+3',
        description: '这是我们的第三个产品，为客户提供最佳解决方案。'
      }
    ],
    // 联系信息
    contactInfo: {
      company: 'Chronicle Enterprise',
      address: '中国北京市朝阳区某某大厦1001室',
      phone: '+86 10 1234 5678',
      email: 'info@chronicle.com',
      workingHours: '周一至周五 9:00-18:00'
    },
    // 流量统计
    analytics: {
      totalVisits: 1234,
      todayVisits: 56,
      pageViews: 3456,
      visitors: [],
      lastResetDate: new Date().toDateString()
    },
    // 用户认证
    isAuthenticated: false
  }),
  
  actions: {
    // 产品管理
    addProduct(product) {
      const newProduct = {
        id: Date.now(),
        ...product
      }
      this.products.push(newProduct)
      this.saveToLocalStorage()
    },
    
    updateProduct(id, updatedProduct) {
      const index = this.products.findIndex(p => p.id === id)
      if (index !== -1) {
        this.products[index] = { ...this.products[index], ...updatedProduct }
        this.saveToLocalStorage()
      }
    },
    
    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
      this.saveToLocalStorage()
    },
    
    // 联系信息管理
    updateContactInfo(info) {
      this.contactInfo = { ...this.contactInfo, ...info }
      this.saveToLocalStorage()
    },
    
    // 流量统计
    trackVisit() {
      // Reset todayVisits if it's a new day
      const today = new Date().toDateString()
      if (this.analytics.lastResetDate !== today) {
        this.analytics.todayVisits = 0
        this.analytics.lastResetDate = today
      }
      
      this.analytics.totalVisits++
      this.analytics.todayVisits++
      this.analytics.pageViews++
      
      const visitor = {
        timestamp: new Date().toISOString(),
        page: window.location.pathname
      }
      this.analytics.visitors.push(visitor)
      
      // 只保留最近100条访问记录
      if (this.analytics.visitors.length > 100) {
        this.analytics.visitors = this.analytics.visitors.slice(-100)
      }
      
      this.saveToLocalStorage()
    },
    
    // 认证
    login(username, password) {
      // 简单的认证逻辑 (演示用途 - 实际应用中应该调用后端API)
      // TODO: Replace with secure backend authentication
      if (username === 'admin' && password === 'admin123') {
        this.isAuthenticated = true
        localStorage.setItem('isAuthenticated', 'true')
        return true
      }
      return false
    },
    
    logout() {
      this.isAuthenticated = false
      localStorage.removeItem('isAuthenticated')
    },
    
    checkAuth() {
      this.isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    },
    
    // 本地存储
    saveToLocalStorage() {
      localStorage.setItem('products', JSON.stringify(this.products))
      localStorage.setItem('contactInfo', JSON.stringify(this.contactInfo))
      localStorage.setItem('analytics', JSON.stringify(this.analytics))
    },
    
    loadFromLocalStorage() {
      const products = localStorage.getItem('products')
      if (products) {
        this.products = JSON.parse(products)
      }
      
      const contactInfo = localStorage.getItem('contactInfo')
      if (contactInfo) {
        this.contactInfo = JSON.parse(contactInfo)
      }
      
      const analytics = localStorage.getItem('analytics')
      if (analytics) {
        this.analytics = JSON.parse(analytics)
      }
      
      this.checkAuth()
    }
  }
})
