export default function Price({ minPrice, maxPrice, value, onChange }) {
  const handleChange = (field) => (e) => {
    const val = e.target.value;
    if (val === "" || (!isNaN(val) && Number(val) >= 0)) {
      onChange({ ...value, [field]: val });
    }
  };

  return (
    <div className="sidebar-item">
      <div className="sidebar-title">Price</div>
      <div className="sidebar-content">
        <div className="price-bar">
          <input
            type="text"
            placeholder={minPrice ? minPrice.toFixed(2) : "0.00"}
            className="input"
            value={value.min}
            onChange={handleChange("min")}
          />
          <input
            type="text"
            placeholder={maxPrice ? maxPrice.toFixed(2) : "999.99"}
            className="input"
            value={value.max}
            onChange={handleChange("max")}
          />
        </div>
      </div>
    </div>
  );
}
