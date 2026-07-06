export default function Header({ cartCount, compareCount, onCartClick }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand">
          <span className="brand-mark">No. 01</span>
          <h1>Aero Cart</h1>
          <span className="brand-sub">a field catalog of things worth owning</span>
        </div>
        <div className="header-actions">
          <div className="tally">
            <span className="tally-label">compared</span>
            <span className="tally-count">{compareCount}</span>
          </div>
          <button className="cart-button" onClick={onCartClick}>
            <span>satchel</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}