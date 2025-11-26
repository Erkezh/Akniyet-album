
<template>
  <div class="app">


    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style>
* {
  margin: 0;
  padding: 0;
  font-family: 'Montserrat';
}

body {
  background-color: #ffffff;
}

.app {
  min-height: 100vh;
}



.main-wrapper {
  width: 100%;
  padding: 40px 0;
  display: flex;
  justify-content: center;
}

</style>
