import Vue from 'vue'
import Vuex from 'vuex'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    user: null,
    isAuthenticated: false,
    loading: false
  },
  
  mutations: {
    SET_USER(state, user) {
      state.user = user
      state.isAuthenticated = !!user
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },
  
  actions: {
    async initAuth({ commit }) {
      commit('SET_LOADING', true)
      
      return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          commit('SET_USER', user)
          commit('SET_LOADING', false)
          unsubscribe()
          resolve(user)
        })
      })
    },
    
    async signOut({ commit }) {
      try {
        await auth.signOut()
        commit('SET_USER', null)
        return true
      } catch (error) {
        console.error('Sign out error:', error)
        return false
      }
    }
  },
  
  getters: {
    currentUser: state => state.user,
    isAuthenticated: state => state.isAuthenticated,
    isLoading: state => state.loading,
    userEmail: state => state.user?.email,
    userName: state => state.user?.displayName,
    userPhoto: state => state.user?.photoURL,
    userUid: state => state.user?.uid,
    userEmailVerified: state => state.user?.emailVerified,
    userProvider: state => state.user?.providerData?.[0]?.providerId
  }
})
