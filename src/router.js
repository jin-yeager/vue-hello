import { createRouter, createWebHistory } from 'vue-router'
import RouteHome from './components/RouteHome.vue'
import RouteAbout from './components/RouteAbout.vue'
import EmpList from './components/EmpList.vue'
import EmpDetail from './components/EmpDetail.vue'
import EmpAdd from './components/EmpAdd.vue'
import EmpMod from './components/EmpMod.vue'

const routes = [
  { path: '/', name: 'home', component: RouteHome},
  { path: '/about', name: 'about', component: RouteAbout},
  { path: '/emp_list.do', name: 'emp_list', component: EmpList},
  { path: '/emp_detail.do', name: 'emp_detail', component: EmpDetail},
  { path: '/emp_add.do', name: 'emp_add', component: EmpAdd},
  { path: '/emp_mod.do', name: 'emp_mod', component: EmpMod},

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router