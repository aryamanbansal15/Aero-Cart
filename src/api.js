const BASE_URL = 'https://dummyjson.com'

export async function fetchProducts({ limit = 100 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`)
  if (!res.ok) throw new Error('Could not reach the catalog right now')
  const data = await res.json()
  return data.products
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`)
  if (!res.ok) throw new Error('Could not load categories')
  return res.json()
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Search failed')
  const data = await res.json()
  return data.products
}