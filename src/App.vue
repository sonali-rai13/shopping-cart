<script setup lang="ts">
import CartView from './views/CartView.vue'
import ToastNotification from './components/ToastNotification.vue'
</script>

<template>
  <main class="min-h-screen bg-gray-50 px-4 py-8">
    <CartView />
    <ToastNotification />
  </main>
</template>