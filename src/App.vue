<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useCartStore } from './stores/cart'

const cart = useCartStore()
const itemCount = computed(() => cart.totalItems)
</script>

<template>
  <div class="app">
    <header class="topbar">
      <div class="container topbar__inner">
        <RouterLink to="/" class="brand">
          <span class="brand__mark">Sarino</span>
          <span class="brand__sub">Coffee</span>
        </RouterLink>

        <nav class="nav">
          <RouterLink to="/" class="nav__link">Home</RouterLink>
          <RouterLink to="/about" class="nav__link">About</RouterLink>
          <RouterLink to="/products" class="nav__link">Products</RouterLink>
          <RouterLink to="/cart" class="nav__link nav__cart">
            Cart <span v-if="itemCount > 0" class="badge">{{ itemCount }}</span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="container main">
      <RouterView />
    </main>
  </div>
</template>

