import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../stores/cart'
import type { Product } from '../types'

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 100,
  description: 'Test description',
  category: 'test',
  image: 'https://test.com/image.png'
}

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('setItems populates the cart', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    expect(store.items).toHaveLength(1)
    expect(store.items[0].product.title).toBe('Test Product')
  })

  it('addItem adds a product with quantity 1', () => {
    const store = useCartStore()
    store.addItem(mockProduct)
    expect(store.items).toHaveLength(1)
    expect(store.items[0].quantity).toBe(1)
  })

  it('removeItem removes the correct product', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    store.removeItem(1)
    expect(store.items).toHaveLength(0)
  })

  it('clearCart empties all items', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 2 }])
    store.clearCart()
    expect(store.items).toHaveLength(0)
  })

  it('incrementQty increases quantity', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    store.incrementQty(1)
    expect(store.items[0].quantity).toBe(2)
  })

  it('incrementQty does not exceed 5', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 5 }])
    store.incrementQty(1)
    expect(store.items[0].quantity).toBe(5)
  })

  it('decrementQty decreases quantity', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 3 }])
    store.decrementQty(1)
    expect(store.items[0].quantity).toBe(2)
  })

  it('decrementQty does not go below 1', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    store.decrementQty(1)
    expect(store.items[0].quantity).toBe(1)
  })

  it('subtotal calculates correctly', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 3 }])
    expect(store.subtotal).toBe(300)
  })

  it('tax is 20% of subtotal', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    expect(store.tax).toBe(20)
  })

  it('total is subtotal plus tax', () => {
    const store = useCartStore()
    store.setItems([{ product: mockProduct, quantity: 1 }])
    expect(store.total).toBe(120)
  })
})