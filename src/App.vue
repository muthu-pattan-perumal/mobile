<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
   <nav class="navbar">
  <!-- Left side: Avatar -->
  <div class="nav-left">
    <img class="avatar" src="https://i.pravatar.cc/50" alt="Avatar" />
  </div>

  <!-- Right side: User tabs -->
  <div class="nav-right">
    <div class="user-menu">
      <router-link to="/users" class="username">Users</router-link>
    </div>
    <div class="user-menu">
      <!-- Go to Add User page -->
      <router-link to="/add-user" class="username">Add User</router-link>
    </div>
  </div>
</nav>


  
  </header>

  <main>
    <router-view />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f3f3f3;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}

.nav-left .avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.nav-right {
  display: flex;
  gap: 1rem; /* spacing between tabs */
}

.user-menu {
  cursor: pointer;
  font-weight: 600;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  transition: background 0.2s;
}

.user-menu:hover {
  background: #e2e8f0; /* hover effect */
}

.username {
  font-weight: 600;
}

.dropdown {
  display: none;
  position: absolute;
  right: 0;
  top: 2rem;
  background: white;
  list-style: none;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 0.5rem 0;
  min-width: 120px;
}

.dropdown li {
  padding: 0.5rem 1rem;
}

.dropdown li a {
  text-decoration: none;
  color: #333;
}

.user-menu:hover .dropdown {
  display: block;
}
</style>
