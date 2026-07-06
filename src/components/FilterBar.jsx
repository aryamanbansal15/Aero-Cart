export default function FilterBar({ categories, activeCategory, onCategoryChange, sortBy, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="category-rail">
        <button
          className={activeCategory === 'all' ? 'category-chip active' : 'category-chip'}
          onClick={() => onCategoryChange('all')}
        >
          all specimens
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            className={activeCategory === cat.slug ? 'category-chip active' : 'category-chip'}
            onClick={() => onCategoryChange(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>
      <div className="sort-control">
        <label htmlFor="sort">sort by</label>
        <select id="sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="relevance">relevance</option>
          <option value="price-asc">price, low to high</option>
          <option value="price-desc">price, high to low</option>
          <option value="rating-desc">rating</option>
        </select>
      </div>
    </div>
  )
}