<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import type { CartItem } from '../types'

defineProps<{ item: CartItem }>()

const store = useCartStore()
</script>

<template>
  <div class="flex items-center gap-4 py-4 border-b border-gray-200">
    <!-- Product Image -->
    <div class="relative w-12 h-12 flex-shrink-0">
      <img
        :src="item.product.image"
        :alt="item.product.title"
        class="w-full h-full object-contain"
      />
      <button
        @click="store.removeItem(item.product.id)"
        class="absolute -top-2 -right-2 w-5 h-5 bg-gray-800 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-500"
      >
        ×
      </button>
    </div>

    <!-- Title -->
    <div class="flex-1 min-w-0">
      <p class="text-sm text-gray-800 line-clamp-2">{{ item.product.title }}</p>
    </div>

    <!-- Unit Price -->
    <div class="w-20 text-sm text-gray-800 text-center">
      ${{ item.product.price.toFixed(2) }}
    </div>

    <!-- Quantity Controls -->
    <div class="flex items-center border border-gray-300 rounded">
      <button
        @click="store.decrementQty(item.product.id)"
        :disabled="item.quantity === 1"
        class="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
      >−</button>
      <span class="px-3 py-1 text-sm border-x border-gray-300">{{ item.quantity }}</span>
      <button
        @click="store.incrementQty(item.product.id)"
        :disabled="item.quantity >= 5"
        :title="item.quantity >= 5 ? 'Maximum 5 items allowed' : ''"
        class="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
      >+</button>
    </div>

    <!-- Line Total -->
    <div class="w-20 text-sm text-gray-800 text-right">
      ${{ (item.product.price * item.quantity).toFixed(2) }}
    </div>
  </div>
</template>
