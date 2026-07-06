export default function CompareTray({ items, onRemove, onOpen, onClear }) {
  if (items.length === 0) return null

  return (
    <div className="compare-tray">
      <div className="compare-tray-inner">
        <div className="pinboard">
          {items.map((item) => (
            <div className="pinboard-card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <button className="pinboard-remove" onClick={() => onRemove(item.id)} aria-label={`unpin ${item.title}`}>
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="compare-tray-actions">
          <button className="ghost-button" onClick={onClear}>clear board</button>
          <button
            className="primary-button"
            onClick={onOpen}
            disabled={items.length < 2}
          >
            compare {items.length} specimens
          </button>
        </div>
      </div>
    </div>
  )
}