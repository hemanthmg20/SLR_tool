import "./Publications.css";

export default function Publications({
  isOpen,
  onClick,
  selectedPublications,
  handlePublicationChange,
}) {
  const activePublications = Object.keys(selectedPublications).filter(
    (key) => selectedPublications[key]
  );

  return (
    <div className="publications-card">
      <div className="card-header" onClick={onClick}>
        <h4 className="card-heading">Publication Types</h4>
        <span className={`accordion-icon ${isOpen ? "open" : ""}`}>▼</span>
      </div>

      <div className={`accordion-content ${isOpen ? "open" : ""}`}>
        <div className="checkbox-list">
          {Object.keys(selectedPublications).map((pubName) => (
            <label className="checkbox-item" key={pubName}>
              <input
                type="checkbox"
                checked={selectedPublications[pubName]}
                onChange={() => handlePublicationChange(pubName)}
              />
              <span className="checkbox-label">{pubName}</span>
            </label>
          ))}
        </div>
      </div>

      {!isOpen && activePublications.length > 0 && (
        <div className="card-summary">
          {activePublications.map((pub) => (
            <span key={pub} className="filter-tag">
              {pub}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
