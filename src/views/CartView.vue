<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCartStore } from '../stores/cart'
import { fetchProducts, postProduct } from '../services/cartApi'
import CartItemRow from '../components/CartItemRow.vue'
import { useToast } from '../composables/useToast'

const { showToast } = useToast()
const store = useCartStore()
const addingItem = ref(false)

const shippingForm = ref({
  city: '',
  address: '',
  postcode: ''
})

const shippingErrors = ref({
  city: '',
  address: '',
  postcode: ''
})

onMounted(async () => {
  store.loading = true
  store.error = null
  try {
    const products = await fetchProducts()
    store.setItems(products.map(p => ({ product: p, quantity: 1 })))
  } catch (e) {
    store.error = 'Failed to load products'
  } finally {
    store.loading = false
  }
})

async function handleAddItem() {
  addingItem.value = true
  const payload = {
    title: 'Opna Women Short Sleeve Moisture',
    price: 29.99,
    description: 'Machine wash, 100% cationic polyester interlock',
    category: 'women clothing',
    image: 'https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png'
  }
  try {
    const product = await postProduct(payload)
    const newProduct = { ...product, id: Date.now() }
    store.addItem(newProduct)
    showToast('Item added to cart!')
  } catch (e) {
    store.error = 'Failed to add item'
    showToast('Failed to add item', 'error')
  } finally {
    addingItem.value = false
  }
}

function handleCheckout() {
  showToast('Proceeding to checkout!')
}

function handleCalculateShipping() {
  // reset errors
  shippingErrors.value = { city: '', address: '', postcode: '' }

  // validate
  let valid = true
  if (!shippingForm.value.city.trim()) {
    shippingErrors.value.city = 'City is required'
    valid = false
  }
  if (!shippingForm.value.address.trim()) {
    shippingErrors.value.address = 'Address is required'
    valid = false
  }
  if (!shippingForm.value.postcode.trim()) {
    shippingErrors.value.postcode = 'Postcode is required'
    valid = false
  } else if (!/^\d+$/.test(shippingForm.value.postcode.trim())) {
    shippingErrors.value.postcode = 'Postcode must contain numbers only'
    valid = false
  }

  if (!valid) return

  // mock random shipping cost between $5 and $30
  const cost = parseFloat((Math.random() * 25 + 5).toFixed(2))
  store.setShipping(cost)
}
</script>

<template>
  <div class="max-w-6xl mx-auto">

    <!-- Loading -->
    <div v-if="store.loading" class="text-center py-20 text-gray-500">
      Loading cart...
    </div>

    <!-- Error -->
    <div v-else-if="store.error" class="text-center py-20 text-red-500">
      {{ store.error }}
    </div>

    <!-- Cart -->
    <div v-else class="flex flex-col lg:flex-row gap-8">

      <!-- Left: Cart Items -->
      <div class="flex-1">
        <!-- Header -->
        <div v-if="store.items.length > 0"
          class="hidden md:flex gap-4 pb-2 text-sm font-bold text-blue-900 uppercase">
          <div class="flex-1">Product</div>
          <div class="w-20 text-right">Price</div>
          <div class="w-28 text-center">Quantity</div>
          <div class="w-20 text-right">Total</div>
        </div>

        <!-- Empty state -->
        <div v-if="store.items.length === 0" class="text-center py-20 text-gray-400">
          Your cart is empty
        </div>

        <!-- Items -->
        <CartItemRow
          v-for="item in store.items"
          :key="item.product.id"
          :item="item"
        />

        <!-- Actions -->
        <div class="flex justify-between mt-6">
          <button
            @click="handleAddItem"
            :disabled="addingItem"
            class="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 disabled:opacity-50"
          >
            {{ addingItem ? 'Adding...' : 'Add Item' }}
          </button>
          <button
            @click="store.clearCart()"
            :disabled="store.items.length === 0"
            class="px-4 py-2 bg-pink-500 text-white text-sm rounded hover:bg-pink-600 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Clear Cart
          </button>
        </div>
      </div>
      
      <div class="w-full lg:w-72 shrink-0">
        <!-- Right: Cart Summary -->
        <div class="pb-2 mb-4">
          <h2 class="text-sm font-bold text-blue-900 text-center uppercase">Cart Totals</h2>
        </div>
        <div class="bg-gray-100 rounded p-4 space-y-3">
          <div class="flex justify-between text-sm text-gray-600 border-b pb-2">
            <span>Subtotal</span>
            <span>${{ store.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-sm text-gray-600 border-b pb-2">
            <span>Shipping</span>
            <span>{{ store.shippingCost !== null ? `$${store.shippingCost.toFixed(2)}` : 'Not calculated' }}</span>
          </div>
          <div class="flex justify-between text-sm text-gray-600 border-b pb-2">
            <span>Tax (20%)</span>
            <span>${{ store.tax.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-sm font-semibold text-gray-800">
            <span>Total</span>
            <span>${{ store.total.toFixed(2) }}</span>
          </div>
          <button
            @click="handleCheckout"
            :disabled="store.items.length === 0"
            class="w-full py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Proceed To Checkout
          </button>
        </div>
        <!-- Shipping Calculator -->
        <div class="pb-2 mb-4 mt-6">
          <h2 class="text-sm font-bold text-blue-900 text-center uppercase">Calculate Shipping</h2>
        </div>
        <div class="bg-gray-100 rounded p-4 space-y-3">
          <div>
            <input
              v-model="shippingForm.city"
              type="text"
              placeholder="City"
              class="w-full border-b border-gray-400 bg-transparent text-sm py-1 outline-none focus:border-gray-600"
            />
            <p v-if="shippingErrors.city" class="text-red-500 text-xs mt-1">{{ shippingErrors.city }}</p>
          </div>

          <div>
            <input
              v-model="shippingForm.address"
              type="text"
              placeholder="Address"
              class="w-full border-b border-gray-400 bg-transparent text-sm py-1 outline-none focus:border-gray-600"
            />
            <p v-if="shippingErrors.address" class="text-red-500 text-xs mt-1">{{ shippingErrors.address }}</p>
          </div>

          <div>
            <input
              v-model="shippingForm.postcode"
              type="text"
              placeholder="Postcode"
              class="w-full border-b border-gray-400 bg-transparent text-sm py-1 outline-none focus:border-gray-600"
            />
            <p v-if="shippingErrors.postcode" class="text-red-500 text-xs mt-1">{{ shippingErrors.postcode }}</p>
          </div>

          <button
            @click="handleCalculateShipping"
            class="w-full py-2 bg-pink-500 text-white text-sm rounded hover:bg-pink-600"
          >
            Calculate Shipping
          </button>
        </div>
      </div>

    </div>
  </div>
</template>
