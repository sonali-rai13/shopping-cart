import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, Product } from '../types'

export const useCartStore = defineStore('cart', () => {
  // state
  const items = ref<CartItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const shippingCost = ref<number | null>(null)

  // getters
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  )
  const tax = computed(() => subtotal.value * 0.2)
  const total = computed(() => subtotal.value + tax.value + (shippingCost.value ?? 0))

  // actions

  function setItems(newItems: CartItem[]) {
    items.value = newItems
  }

  function addItem(product: Product) {
    items.value.push({ product, quantity: 1 })
  }

  function removeItem(productId: number) {
    items.value = items.value.filter(item => item.product.id !== productId)
  }

  function clearCart() {
    items.value = []
    shippingCost.value = 0
  }

  function incrementQty(productId: number) {
    const item = items.value.find(item => item.product.id === productId)
    if (!item || item.quantity >= 5) return 
    item.quantity++
  }

  function decrementQty(productId: number) {
    const item = items.value.find(item => item.product.id === productId)
    if (!item || item.quantity <= 1) return
    item.quantity--
  }

  function setShipping(cost: number) {
    shippingCost.value = cost
  }

  return {
    items, loading, error, shippingCost,
    subtotal, tax, total,
    setItems, addItem, removeItem, clearCart, incrementQty, decrementQty, setShipping
  }
})