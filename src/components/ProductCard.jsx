export default function ProductCard({ product, isComparing, onToggleCompare, onAddToCart }) {
  const accession = String(product.id).padStart(4, '0')

  return (
    <article className="specimen-card">
      <div className="specimen-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <span className="accession-tag">No. {accession}</span>
      </div>
      <div className="specimen-body">
        <p className="specimen-category">{product.category}</p>
        <h3 className="specimen-title">{product.title}</h3>
        <p className="specimen-price">${product.price.toFixed(2)}</p>
        <div className="specimen-meta">
          <span className="rating-dot" />
          <span>{product.rating.toFixed(1)} rating</span>
          <span className="meta-divider">·</span>
          <span>{product.stock} in stock</span>
        </div>
      </div>
      <div className="specimen-actions">
        <button
          className={isComparing ? 'pin-button pinned' : 'pin-button'}
          onClick={() => onToggleCompare(product)}
        >
          {isComparing ? 'unpin' : 'pin to compare'}
        </button>
        <button className="add-button" onClick={() => onAddToCart(product)}>
          add to satchel
        </button>
      </div>
    </article>
  )
}