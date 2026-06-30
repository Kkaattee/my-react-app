export default function Categories({ categories, selected, onChange }) {
  const toggleCategory = (category) => {
    if (selected.includes(category)) {
      onChange(selected.filter((c) => c !== category));
    } else {
      onChange([...selected, category]);
    }
  };

  return (
    <div className="sidebar-item">
      <div className="sidebar-title">Categories</div>
      <div className="sidebar-content">
        <ul className="custom-list">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`item ${selected.includes(cat) ? "active" : ""}`}
              onClick={() => toggleCategory(cat)}
              style={{ cursor: "pointer" }}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
