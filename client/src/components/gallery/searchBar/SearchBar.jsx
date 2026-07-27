import "./SearchBar.css";

/**
 * Text input for filtering the picture gallery by name or artist.
 *
 * @param {string} value current search term
 * @param {Function} onChange called with the new search term on input
 */
function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by picture or artist name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
