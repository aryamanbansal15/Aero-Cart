export default function Cart({ open, items, onClose, onRemove, onChangeQty }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className={open ? 'cart-drawer open' : 'cart-drawer'}>
      <div className="cart-drawer-header">
        <h2>your satchel</h2>
        <button className="model-close" onClick={onClose} aria-label="close satchel">×</button>
      </div>
      {items.length === 0 ? (
        <p className="state-message">nothing packed yet. pin a few specimens and add them here.</p>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <div className="cart-row" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-row-body">
                  <p className="cart-row-title">{item.title}</p>
                  <p className="cart-row-price">${item.price.toFixed(2)}</p>
                  <div className="qty-control">
                    <button onClick={() => onChangeQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onChangeQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <button className="cart-remove" onClick={() => onRemove(item.id)}>remove</button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <span>total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  )
}