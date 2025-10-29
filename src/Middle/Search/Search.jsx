import "./Search.css";
import GeoModal from "./GeoModal.jsx";

export default function Search({
  userSearch,
  setUserSearch,
  savedLocations,
  setSavedLocations,
  showModal,
  setShowModal,
  handleSearch,
}) {
  const openGeoModal = () => {
    setShowModal(true);
  };

  const getLocationText = () => {
    if (savedLocations.length === 0) {
      return <span className="location-none-text">None</span>;
    }
    if (savedLocations.length === 1) {
      return <span className="location-value-text">{savedLocations[0]}</span>;
    }
    return (
      <span className="location-value-text">{savedLocations.join(", ")}</span>
    );
  };

  return (
    <>
      <div className="search-container">
        <div className="search-bar">
          <input
            className="search-input"
            type="text"
            placeholder="Search"
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
          />
        </div>

        {userSearch.length > 0 && userSearch.length < 3 && (
          <div className="search-warning">Minimum 3 characters needed</div>
        )}

        <div className="location-display">
          <strong>Geographic Region:</strong>
          {getLocationText()}
          <button className="location-change-btn" onClick={openGeoModal}>
            Change
          </button>
        </div>

        <div className="search-btns">
          <button
            onClick={handleSearch}
            disabled={userSearch.length < 3}
            className="primary-btn"
          >
            Search & Synthesize
          </button>
          <button className="secondary-btn">Save Query</button>
          <button className="secondary-btn">Set Alert</button>
        </div>
      </div>

      <GeoModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        savedLocations={savedLocations}
        onSave={setSavedLocations}
      />
    </>
  );
}
