<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <h1>D&D Tracker</h1>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/monsters">Bestiary</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
  
  <footer>
    <p>D&D Tracker - IMAC 2026</p>
  </footer>
</template>

<style scoped>
header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem;
  text-align: center;
}
nav a {
  color: white;
  text-decoration: none;
  margin: 0 1rem;
  font-weight: bold;
}
nav a.router-link-active { color: #42b983; }
main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 2rem 80px 2rem;
}
footer {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 50px;
  background-color: #f8f9fa;
  display: flex;
  justify-content: center;
  align-items: center;
  border-top: 1px solid #ddd;
}
</style>