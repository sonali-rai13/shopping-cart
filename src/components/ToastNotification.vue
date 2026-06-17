<template>
  <Transition name="toast">
    <div
      v-if="toast"
      :class="[
        'fixed bottom-6 right-6 px-5 py-3 rounded shadow-lg text-white text-sm z-50',
        toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
      ]"
    >
      {{ toast.message }}
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useToast } from '../composables/useToast'
const { toast } = useToast()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>