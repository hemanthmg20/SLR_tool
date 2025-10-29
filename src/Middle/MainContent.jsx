import Search from "./Search/Search.jsx";
import MidSummary from "./Mid-summary";

export default function MainContent({
  userSearch,
  setUserSearch,
  savedLocations,
  setSavedLocations,
  showModal,
  setShowModal,
  handleSearch,
}) {
  return (
    <>
      <Search
        userSearch={userSearch}
        setUserSearch={setUserSearch}
        savedLocations={savedLocations}
        setSavedLocations={setSavedLocations}
        showModal={showModal}
        setShowModal={setShowModal}
        handleSearch={handleSearch}
      />
      <MidSummary  />
    </>
  );
}
