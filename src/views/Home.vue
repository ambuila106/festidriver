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
      <UserGreetingCard />
    </div>
  </div>
</template>

<script>
import app from '@/firebase.js'
import { getDatabase, ref, onValue, set} from "firebase/database";

import UserGreetingCard from '@/components/UserGreetingCard.vue';

export default {
  name: 'Home',
  components: { UserGreetingCard },
  data() {
    return {
      publication: '',
      publications: [],
      db: null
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
        this.$router.push('/festidriver/signin');
      }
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




</style>
