import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/Login.vue'
import Products from '../components/Products.vue'
import Database from '../components/Database.vue'
import Orders from '../components/Orders.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/products', component: Products, meta: { requiresAuth: true } },
  { path: '/database', component: Database, meta: { requiresAuth: true } },
  { path: '/orders', component: Orders, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router

