export default function Colors({ colors, selected, onChange }) {
  const toggleColor = (color) => {
    if (selected.includes(color)) {
      onChange(selected.filter((c) => c !== color));
    } else {
      onChange([...selected, color]);
    }
  };

  return (
    <div className="sidebar-item">
      <div className="sidebar-title">Colors</div>
      <div className="sidebar-content">
        <div className="colors">
          {(colors || []).map((color) => (
            <div key={color} className="color">
              <input
                type="checkbox"
                className="color-checkbox"
                id={`color-${color.toLowerCase()}`}
                checked={selected.includes(color)}
                onChange={() => toggleColor(color)}
              />
              <label
                htmlFor={`color-${color.toLowerCase()}`}
                className="color-name"
              >
                {color}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
