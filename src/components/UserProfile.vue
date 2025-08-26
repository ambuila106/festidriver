<template>
  <div class="user-profile">
    <div class="card bg-dark text-white">
      <div class="card-body text-center">
        <div v-if="userPhoto && !imageError" class="mb-3">
          <img :src="optimizedPhotoUrl" 
               alt="Profile" 
               class="rounded-circle" 
               width="80" 
               height="80"
               @error="handleImageError"
               @load="handleImageLoad">
        </div>
        <div v-else class="profile-placeholder-large rounded-circle d-flex align-items-center justify-content-center mb-3">
          {{ userName?.charAt(0) || 'U' }}
        </div>
        <h5 class="card-title">{{ userName || 'Usuario' }}</h5>
        <p class="card-text text-muted">{{ userEmail }}</p>
        <p class="card-text text-muted small">ID: {{ userUid }}</p>
        <p v-if="userEmailVerified" class="card-text text-success small">
          ✓ Email verificado
        </p>
        <div class="d-grid gap-2">
          <button @click="signOut" class="btn btn-outline-danger">
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'UserProfile',
  data() {
    return {
      imageError: false
    }
  },
  computed: {
    ...mapGetters(['userName', 'userEmail', 'userPhoto', 'userUid', 'userEmailVerified']),
    optimizedPhotoUrl() {
      if (!this.userPhoto) return '';
      
      // Optimize Google profile photo URL
      let url = this.userPhoto;
      
      // Remove size parameter and add optimal size
      if (url.includes('googleusercontent.com')) {
        url = url.replace(/=s\d+-c/, '=s150-c');
      }
      
      return url;
    }
  },
  methods: {
    handleImageError() {
      console.log('Image failed to load in UserProfile, using fallback');
      this.imageError = true;
    },
    
    handleImageLoad() {
      console.log('Image loaded successfully in UserProfile');
      this.imageError = false;
    },
    
    async signOut() {
      const success = await this.$store.dispatch('signOut');
      if (success) {
        this.$router.push('/festi-driver/signin');
      }
    }
  }
}
</script>

<style scoped>
.user-profile {
  max-width: 300px;
  margin: 0 auto;
}

.card {
  border: 1px solid rgba(52, 97, 252, 0.3);
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.profile-placeholder-large {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #3460fd, #6c5ce7);
  color: white;
  font-weight: bold;
  font-size: 32px;
  margin: 0 auto;
}
</style>
