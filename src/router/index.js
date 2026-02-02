import { createRouter, createWebHashHistory } from 'vue-router'
// Kita akan buat file-file view ini setelah ini
import HomeView from '../views/HomeView.vue'
import ScheduleView from '../views/ScheduleView.vue'
import ProfileView from '../views/ProfileView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/jadwal', component: ScheduleView },
  { path: '/profil', component: ProfileView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
