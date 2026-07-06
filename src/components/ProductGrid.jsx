import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, compareIds, onToggleCompare, onAddToCart, loading, error }) {
  if (loading) {
    return <div className="state-message">turning pages...</div>
  }

  if (error) {
    return <div className="state-message state-error">{error}</div>
  }

  if (products.length === 0) {
    return (
      <div className="state-message">
        no specimens match that search. try a broader term, or clear the filter.
      </div>
    )
  }

  return (
    <div className="specimen-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isComparing={compareIds.includes(product.id)}
          onToggleCompare={onToggleCompare}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}