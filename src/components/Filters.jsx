export default function Filters({ categories, actif, onChange }) {
  return (
    <div className="filters-wrap">
      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${actif === cat ? "active" : ""}`}
            onClick={() => onChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
