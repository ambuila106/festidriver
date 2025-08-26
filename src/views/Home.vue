<template>
  <div class="p-4 container-fluid pt-2 col-12 col-sm-10 col-md-7 col-lg-6 col-xl-4">
    <!-- User info header when authenticated -->
    <div v-if="$store.getters.isAuthenticated" class="user-header mb-4">
      <div class="d-flex justify-content-between align-items-center py-2">
        <span class="text-white">{{ $store.getters.userName || $store.getters.userEmail }}</span>
        <button @click="signOut" class="btn btn-outline-light btn-sm">Cerrar sesión</button>
      </div>
    </div>
    
    <div>
      <h1 class="fw-bold mb-5 text-primary fs-3">FESTIDRIVER</h1>
      
      <!-- User greeting card when authenticated -->
      <div v-if="$store.getters.isAuthenticated" class="greeting-section mb-4">
        <h2 class="text-white fs-4 mb-3">¡Hola {{ $store.getters.userName }}! 👋</h2>
        <div class="user-info d-flex align-items-center gap-3">
          <img v-if="$store.getters.userPhoto && !imageError" 
               :src="optimizedPhotoUrl" 
               alt="Profile" 
               class="rounded-circle" 
               width="50" 
               height="50"
               @error="handleImageError"
               @load="handleImageLoad">
          <div v-else class="profile-placeholder rounded-circle d-flex align-items-center justify-content-center">
            {{ $store.getters.userName?.charAt(0) || 'U' }}
          </div>
          <div>
            <p class="mb-1 text-muted">{{ $store.getters.userEmail }}</p>
            <small class="text-success" v-if="$store.getters.userEmailVerified">
              ✓ Email verificado
            </small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import app from '@/firebase.js'
import { getDatabase, ref, onValue, set} from "firebase/database";

export default {
  name: 'Home',
  components: {  },
  data() {
    return {
      publication: '',
      publications: [],
      db: null,
      imageError: false
    }
  },
  computed: {
    optimizedPhotoUrl() {
      if (!this.$store.getters.userPhoto) return '';
      
      // Optimize Google profile photo URL
      let url = this.$store.getters.userPhoto;
      
      // Remove size parameter and add optimal size
      if (url.includes('googleusercontent.com')) {
        url = url.replace(/=s\d+-c/, '=s150-c');
      }
      
      return url;
    }
  },
  async mounted() {
    //const db = firebase.database().ref();
    this.db = getDatabase();
    const starCountRef = ref(this.db, 'publications/');
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val()
      console.log("data: ", data)
      this.publications = data
    })

    console.log(getDatabase(app))
  },

  methods: {
    async signOut() {
      const success = await this.$store.dispatch('signOut');
      if (success) {
        this.$router.push('/festi-driver/signin');
      }
    },
    
    handleImageError() {
      console.log('Image failed to load, using fallback');
      this.imageError = true;
    },
    
    handleImageLoad() {
      console.log('Image loaded successfully');
      this.imageError = false;
    },
    
    addPublication() {
      console.log("publication: ", this.publication)
      if (this.publication) {
        this.publications.unshift(this.publication)
        console.log(this.publications)
        set(ref(this.db, 'publications/'), this.publications)
        this.publication = ''
      }
    }
  }
}
</script>

<style>
.text-primary {
  color: #3460fd;
  color: white;
}

.user-header {
  background-color: rgba(52, 97, 252, 0.1);
  border: 1px solid rgba(52, 97, 252, 0.2);
  border-radius: 15px;
  padding: 1rem;
}

.greeting-section {
  background: linear-gradient(135deg, rgba(52, 97, 252, 0.1) 0%, rgba(52, 97, 252, 0.05) 100%);
  border: 1px solid rgba(52, 97, 252, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
}

.user-info img {
  border: 2px solid rgba(52, 97, 252, 0.3);
}

.profile-placeholder {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #3460fd, #6c5ce7);
  color: white;
  font-weight: bold;
  font-size: 20px;
}

.text-success {
  color: #28a745 !important;
}


</style>
