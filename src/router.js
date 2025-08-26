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
      redirect: '/festi-driver'
    },
    {
      path: '/festi-driver',
      name: 'festi-driver',
      component: App,
      children: [
        {
          path: '/festi-driver/signin',
          name: 'signin',
          component: SignIn,
          meta: { requiresGuest: true }
        },
        {
          path: '/festi-driver/signup',
          name: 'signup',
          component: SignUp,
          meta: { requiresGuest: true }
        },
        {
          path: '/festi-driver/subscribe',
          name: 'subscribe',
          component: Subscribe,
          meta: { requiresAuth: true }
        },
        {
          path: '/festi-driver/home',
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
  
  // Handle /festi-driver route specifically
  if (to.path === '/festi-driver') {
    if (isAuthenticated) {
      next('/');
    } else {
      next('/festi-driver/signin');
    }
    return;
  }
  
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      next('/festi-driver/signin');
    } else {
      next();
    }
  } else if (to.matched.some(record => record.meta.requiresGuest)) {
    if (isAuthenticated) {
      next('/festi-driver');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router
