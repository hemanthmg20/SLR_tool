import "./Sources.css";

export default function Sources({
  isOpen,
  onClick,
  selectedSources,
  handleSourceChange,
}) {
  const activeSources = Object.keys(selectedSources).filter(
    (key) => selectedSources[key]
  );
  const showWarning = isOpen && activeSources.length === 0;

  return (
    <div className="sources-card">
      <div className="card-header" onClick={onClick}>
        <h4 className="card-heading">Data Sources</h4>
        <span className={`accordion-icon ${isOpen ? "open" : ""}`}>▼</span>
      </div>

      <div className={`accordion-content ${isOpen ? "open" : ""}`}>
        <div className="checkbox-list">
          {Object.keys(selectedSources).map((sourceName) => (
            <label className="checkbox-item" key={sourceName}>
              <input
                type="checkbox"
                checked={selectedSources[sourceName]}
                onChange={() => handleSourceChange(sourceName)}
              />
              <span className="checkbox-label">{sourceName}</span>
            </label>
          ))}
        </div>

        {showWarning && (
          <div className="card-warning">
            ⚠️ At least one data source must be selected.
          </div>
        )}
      </div>

      {!isOpen && activeSources.length > 0 && (
        <div className="card-summary">
          {activeSources.map((source) => (
            <span key={source} className="filter-tag">
              {source}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
