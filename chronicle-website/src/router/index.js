import { createRouter, createWebHistory } from 'vue-router'
import { useMainStore } from '../stores'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue')
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../views/Products.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact.vue')
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/admin/AdminLayout.vue'),
      redirect: '/admin/dashboard',
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'admin-dashboard',
          component: () => import('../views/admin/Dashboard.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'products',
          name: 'admin-products',
          component: () => import('../views/admin/ProductManagement.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'contact',
          name: 'admin-contact',
          component: () => import('../views/admin/ContactManagement.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'analytics',
          name: 'admin-analytics',
          component: () => import('../views/admin/Analytics.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'homepage',
          name: 'admin-homepage',
          component: () => import('../views/admin/HomepageConfig.vue'),
          meta: { requiresAuth: true }
        }
      ]

    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: () => import('../views/admin/Login.vue')
    }
  ]
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const store = useMainStore()
  
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next('/admin/login')
  } else {
    next()
  }
})

export default router
