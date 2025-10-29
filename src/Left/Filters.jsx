import "./Filters.css";

export default function Filters({
  isOpen,
  onClick,
  selectedFilters,
  handleFilterChange,
}) {
  const activeFilters = Object.keys(selectedFilters).filter(
    (key) => selectedFilters[key]
  );
  const noFiltersSelected = activeFilters.length === 0;

  return (
    <div className="filters-card">
      <div className="card-header" onClick={onClick}>
        <h4 className="card-heading">Literature Type Filter</h4>
        <span className={`accordion-icon ${isOpen ? "open" : ""}`}>▼</span>
      </div>

      <div className={`accordion-content ${isOpen ? "open" : ""}`}>
        <div className="filter-options-group">
          {Object.keys(selectedFilters).map((filterName) => {
            const isDisabled = filterName === "Conferences";

            return (
              <label
                className={`filter-checkbox-row ${
                  isDisabled ? "disabled-filter" : ""
                }`}
                key={filterName}
              >
                <input
                  type="checkbox"
                  checked={selectedFilters[filterName]}
                  onChange={() => handleFilterChange(filterName)}
                  disabled={isDisabled}
                />
                {filterName}
              </label>
            );
          })}
        </div>

        {/* --- MOVED THE WARNING BLOCK HERE (to the bottom) --- */}
        {noFiltersSelected && (
          <div className="filter-warning">
            ⚠️ At least one filter must be selected.
          </div>
        )}
        {/* --- END --- */}
      </div>

      {!isOpen && activeFilters.length > 0 && (
        <div className="card-summary">
          {activeFilters.map((filter) => (
            <span key={filter} className="filter-tag">
              {filter}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
