import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import ProdutosView from '../views/ProdutoView.vue'
import CadastroProdutoView from '../views/CadastroProdutoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'login', component: LoginView},
    {path: '/produtos', name: 'produtos', component: ProdutosView},
    {path: '/cadastro', name: 'cadastro', component: CadastroProdutoView},
  ],
})

export default router
