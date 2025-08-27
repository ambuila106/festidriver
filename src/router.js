import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import App from './App.vue'

import SignIn from './views/SignIn.vue'
import SignUp from './views/SignUp.vue'
import Subscribe from './views/Subscribe.vue'

Vue.use(Router)

const router = new Router({
  mode: 'history', // utilizar la API de History para rutas sin # en la URL
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/festidriver'
    },
    {
      path: '/festidriver',
      name: 'festidriver',
      component: App,
      children: [
        {
          path: '/festidriver/signin',
          name: 'signin',
          component: SignIn,
          meta: { requiresGuest: true }
        },
        {
          path: '/festidriver/signup',
          name: 'signup',
          component: SignUp,
          meta: { requiresGuest: true }
        },
        {
          path: '/festidriver/subscribe',
          name: 'subscribe',
          component: Subscribe,
          meta: { requiresAuth: true }
        },
        {
          path: '/festidriver/home',
          name: 'home',
          component: Home,
          meta: { requiresAuth: true }
        },
      ]
    }
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = router.app.$store?.getters.isAuthenticated || false;
  
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      next('/festidriver/signin');
    } else {
      next();
    }
  } else if (to.matched.some(record => record.meta.requiresGuest)) {
    if (isAuthenticated) {
      next('/festidriver/home');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router
