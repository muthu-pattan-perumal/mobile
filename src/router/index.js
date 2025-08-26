import { createRouter, createWebHistory } from 'vue-router'
import users from '@/pages/UsersPage.vue'
import AddUser from '../pages/AddUser.vue'

const routes = [
    { path: '/add-user', name: 'AddUser', component: AddUser },
    { path: '/users', name: 'users', component: users },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
