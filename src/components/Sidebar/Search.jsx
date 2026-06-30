import { useState, useEffect } from "react";

function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default function Search({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, onSearch]);

  return (
    <div className="search">
      <label>
        <input
          type="text"
          placeholder="Search"
          className="input search-row"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <img src="/icons/search.svg" alt="search" className="search-icon" />
      </label>

      {debouncedSearchTerm && (
        <small style={{ color: "#666", display: "block", marginTop: "4px" }}>
          Поиск: {debouncedSearchTerm}
        </small>
      )}
    </div>
  );
}
