import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CompareTray from './components/CompareTray.jsx'
import CompareModel from './components/CompareModel.jsx'
import Cart from './components/Cart.jsx'
import { fetchProducts, fetchCategories } from './api.js'
import { useDebounce } from './hooks/useDebounce.js'

export default function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('relevance')

  const [compareItems, setCompareItems] = useState([])
  const [compareOpen, setCompareOpen] = useState(false)

  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const debouncedSearch = useDebounce(searchTerm, 350)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        const [productList, categoryList] = await Promise.all([
          fetchProducts({ limit: 100 }),
          fetchCategories(),
        ])
        if (!cancelled) {
          setProducts(productList)
          setCategories(categoryList)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  const visibleProducts = useMemo(() => {
    let list = [...products]

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory)
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.trim().toLowerCase()
      list = list.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating-desc') list.sort((a, b) => b.rating - a.rating)

    return list
  }, [products, activeCategory, debouncedSearch, sortBy])

  function toggleCompare(product) {
    setCompareItems((current) => {
      const exists = current.find((p) => p.id === product.id)
      if (exists) return current.filter((p) => p.id !== product.id)
      if (current.length >= 4) return current
      return [...current, product]
    })
  }

  function removeFromCompare(id) {
    setCompareItems((current) => current.filter((p) => p.id !== id))
  }

  function addToCart(product) {
    setCartItems((current) => {
      const existing = current.find((p) => p.id === product.id)
      if (existing) {
        return current.map((p) => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...current, { ...product, qty: 1 }]
    })
    setCartOpen(true)
  }

  function removeFromCart(id) {
    setCartItems((current) => current.filter((p) => p.id !== id))
  }

  function changeQty(id, qty) {
    if (qty < 1) {
      removeFromCart(id)
      return
    }
    setCartItems((current) => current.map((p) => p.id === id ? { ...p, qty } : p))
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="page">
      <Header
        cartCount={cartCount}
        compareCount={compareItems.length}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="content">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <ProductGrid
          products={visibleProducts}
          compareIds={compareItems.map((p) => p.id)}
          onToggleCompare={toggleCompare}
          onAddToCart={addToCart}
          loading={loading}
          error={error}
        />
      </main>

      <CompareTray
        items={compareItems}
        onRemove={removeFromCompare}
        onOpen={() => setCompareOpen(true)}
        onClear={() => setCompareItems([])}
      />

      {compareOpen && (
        <CompareModel items={compareItems} onClose={() => setCompareOpen(false)} />
      )}

      <Cart
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onChangeQty={changeQty}
      />

      {cartOpen && <div className="scrim" onClick={() => setCartOpen(false)} />}
    </div>
  )
}