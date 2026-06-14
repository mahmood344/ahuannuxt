<template>
  <v-app-bar :elevation="2" density="compact">
  <template v-slot:prepend>
    <v-app-bar-nav-icon></v-app-bar-nav-icon>
  </template>

  <v-app-bar-title>Application Bar
    <NuxtLink to="/profile"><v-btn v-if="showItemMenu">profile</v-btn></NuxtLink>
    <NuxtLink to="/posts"><v-btn v-if="showItemMenu">posts</v-btn></NuxtLink>
  </v-app-bar-title>
  <NuxtLink to="/register"><v-btn v-if="!showItemMenu">register</v-btn></NuxtLink>
  <NuxtLink to="/login"><v-btn v-if="!showItemMenu">login</v-btn></NuxtLink>
  <v-btn v-if="showItemMenu" v-on:click="logout">logout</v-btn>
</v-app-bar>
</template>

<script setup>
    const showItemMenu = useState('showItemMenu' , ()=> false);
    const userData = useState('userData')
   async function logout(){
        try {
            const response = await fetch('api/logout');
            console.log(response);
            showItemMenu.value = '';
            userData.value = '';
            return navigateTo('/login')
        } catch (error) {
            console.log(error);
        }
    }
</script>

<style>

</style>