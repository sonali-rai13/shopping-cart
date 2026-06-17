import type { Product } from '../types'

const API_URL = 'https://fakestoreapi.com/products'

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}?limit=5`)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export async function postProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const response = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
    //body: JSON.stringify({ title: 'New Product', price: 29 })
  })
  if (!response.ok) throw new Error('Failed to add product')
  return response.json()
}