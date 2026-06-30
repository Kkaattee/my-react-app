export default function ApplyFilter({ onClick }) {
  return (
    <div className="button-wrapper">
      <button className="button" onClick={onClick}>
        Apply Filter
      </button>
      <div className="vertical-line"></div>
    </div>
  );
}
