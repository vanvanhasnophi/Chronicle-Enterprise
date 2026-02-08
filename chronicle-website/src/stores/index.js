import { defineStore } from 'pinia'
import CryptoJS from 'crypto-js'
import axios from 'axios'

// SHA-256 hashing helper
const hashString = async (str) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const useMainStore = defineStore('main', {
  state: () => ({
    // 产品数据
    products: [
      // Default initial state, will be overwritten by API fetch
    ],
    // 联系信息
    contactInfo: {
      displayName: 'Chronicle Enterprise',
      fullName: 'Chronicle Enterprise Co., Ltd.',
      address: '中国北京市朝阳区某某大厦1001室',
      phone: '+86 10 1234 5678',
      email: 'info@chronicle.com',
      workingHours: '周一至周五 9:00-18:00'
    },
    // 流量统计
    analytics: {
      totalVisits: 0,
      todayVisits: 0,
      pageViews: 0,
      visitors: [],
      lastResetDate: new Date().toDateString(),
    },
    // 主页配置
    homepageConfig: {
      layoutType: 'type1',
      heroTitle: 'Chronicle Enterprise',
      heroSubtitle: '打造卓越企业解决方案',
      carouselImages: [],
      companyIntro: ''
    },
    // 用户认证
    isAuthenticated: false
  }),
  
  actions: {
    // API Interactors
    async loadConfig() {
      try {
        // Try fetching config from server API
        const response = await axios.get('/api/config');
        const data = response.data;
        
        if (data) {
          if (data.products) this.products = data.products;
          if (data.contactInfo) this.contactInfo = { ...this.contactInfo, ...data.contactInfo };
          if (data.homepageConfig) this.homepageConfig = { ...this.homepageConfig, ...data.homepageConfig };
          if (data.analytics) {
             const loadedAnalytics = data.analytics;
             if (!loadedAnalytics.visitors) loadedAnalytics.visitors = [];
             this.analytics = { ...this.analytics, ...loadedAnalytics };
          }
        }
      } catch (error) {
        console.error('Failed to load config from server:', error);
        // Fallback or just stay with defaults
      }
      
      this.checkAuth();
    },

    async saveConfig() {
      try {
        const payload = {
          products: this.products,
          contactInfo: this.contactInfo,
          homepageConfig: this.homepageConfig,
          analytics: this.analytics
        };
        await axios.post('/api/save-config', payload);
      } catch (error) {
        console.error('Failed to save config to server:', error);
      }
    },

    // 产品管理
    addProduct(product) {
      const newProduct = {
        id: Date.now(),
        ...product
      }
      this.products.push(newProduct)
      this.saveConfig()
    },
    
    updateProduct(id, updatedProduct) {
      const index = this.products.findIndex(p => p.id === id)
      if (index !== -1) {
        this.products[index] = { ...this.products[index], ...updatedProduct }
        this.saveConfig()
      }
    },
    
    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
      this.saveConfig()
    },
    
    // 联系信息管理
    updateContactInfo(info) {
      this.contactInfo = { ...this.contactInfo, ...info }
      this.saveConfig()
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
      
      // Important: analytics update frequency might be high, consider debounce in real apps
      // For this demo, we save directly
      this.saveConfig()
    },

    // 认证
    async login(username, password) {
      const usernameHash = await hashString(username);
      const passwordHash = await hashString(password);

      const targetUserHash = import.meta.env.VITE_ADMIN_USER_HASH;
      
      const storedPassHash = localStorage.getItem('adminPassHash');
      const targetPassHash = storedPassHash || import.meta.env.VITE_ADMIN_PASS_HASH;

      if (usernameHash === targetUserHash && passwordHash === targetPassHash) {
        this.isAuthenticated = true
        localStorage.setItem('isAuthenticated', 'true')
        return true
      }
      return false
    },

    async changePassword(oldPassword, newPassword) {
      const oldPasswordHash = await hashString(oldPassword);
      
      const storedPassHash = localStorage.getItem('adminPassHash');
      const currentPassHash = storedPassHash || import.meta.env.VITE_ADMIN_PASS_HASH;
      
      if (oldPasswordHash !== currentPassHash) {
        return false;
      }
      
      const newPasswordHash = await hashString(newPassword);
      localStorage.setItem('adminPassHash', newPasswordHash);
      // We don't save password hash to server config public file for security reasons
      // unless specifically requested. We keep it in localstorage or env.
      return true;
    },
    
    logout() {
      this.isAuthenticated = false
      localStorage.removeItem('isAuthenticated')
    },
    
    checkAuth() {
      this.isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    },
    
    // Removed encryption/localStorage logic in favor of server API
    /* loadFromLocalStorage() { ... } replaced by loadConfig() */
    /* saveToLocalStorage() { ... } replaced by saveConfig() */
  }
})
