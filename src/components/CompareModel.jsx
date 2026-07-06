export default function CompareModel({ items, onClose }) {
  const rows = [
    { label: 'price', get: (p) => `$${p.price.toFixed(2)}` },
    { label: 'rating', get: (p) => `${p.rating.toFixed(1)} / 5` },
    { label: 'brand', get: (p) => p.brand || '—' },
    { label: 'category', get: (p) => p.category },
    { label: 'stock', get: (p) => `${p.stock} units` },
    { label: 'warranty', get: (p) => p.warrantyInformation || 'not specified' },
    { label: 'shipping', get: (p) => p.shippingInformation || 'not specified' },
  ]

  return (
    <div className="model-backdrop" onClick={onClose}>
      <div className="model-panel" onClick={(e) => e.stopPropagation()}>
        <div className="model-header">
          <h2>side by side</h2>
          <button className="model-close" onClick={onClose} aria-label="close comparison">×</button>
        </div>
        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th></th>
                {items.map((item) => (
                  <th key={item.id}>
                    <img src={item.thumbnail} alt={item.title} />
                    <span>{item.title}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="row-label">{row.label}</td>
                  {items.map((item) => (
                    <td key={item.id}>{row.get(item)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}