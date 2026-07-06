export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-index">index —</span>
      <input
        type="text"
        placeholder="search the catalog by name, brand, or material..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}