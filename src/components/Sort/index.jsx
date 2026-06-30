import "../../styles/components/_sort.scss";

export default function Sort({ sortType, onSortChange }) {
  return (
    <div className="sort">
      <select
        className="input sort-select"
        value={sortType}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="relevance">По релевантности</option>
        <option value="name-asc">По названию (A-Z)</option>
        <option value="price-asc">По цене (сначала дешёвые)</option>
      </select>
    </div>
  );
}