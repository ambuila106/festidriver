<template>
  <div class="p-4 container-fluid pt-5 col-12 col-sm-10 col-md-7 col-lg-6 col-xl-4">
    <div>
      <h1 class="fw-bold mb-5 text-primary fs-3">¡Bienvenido de vuelta! 👋</h1>
      <FieldInput placeholder="Correo" type="text"></FieldInput>
      <FieldInput placeholder="Contraseña" class="mt-3" type="password"></FieldInput>
      <FButton class="my-5"></FButton>
      
      <div class="d-flex align-items-center justify-content-between">
        <div class="border-top border-2 w-25"></div>
        <span>O inicia con</span>
        <div class="border-top border-2 w-25"></div>
      </div>

      <FSocialButton class="mt-3" @click="signInWithGoogle"></FSocialButton>

    </div>
  </div>
</template>
  
<script>
import FieldInput from '../components/FieldInput.vue';
import FButton from '../components/FButton.vue';
import FSocialButton from '../components/FSocialButton.vue';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

export default {
  name: 'SignIn',
  components: { FieldInput, FButton, FSocialButton },
  methods: {
    async signInWithGoogle() {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        console.log(user);
        
        // Update store with user data
        this.$store.commit('SET_USER', user);
        
        this.$router.push('/festi-driver/home');
      } catch (error) {
        console.error('Google sign-in error:', error);
        alert('No se pudo iniciar sesión con Google.');
      }
    }
  }
}
</script>

<style>
.text-primary {
  color: #3460fd;
}
</style>
