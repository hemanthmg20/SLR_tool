import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Search.css";

const API_URL = "https://restcountries.com/v3.1/all?fields=name";

export default function GeoModal({ isOpen, onClose, savedLocations, onSave }) {
  const [countryList, setCountryList] = useState([]);
  const [isGlobal, setIsGlobal] = useState(true);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(API_URL);
        const names = response.data
          .map((country) => country.name.common)
          .sort();
        setCountryList(names);
      } catch (error) {
        console.error("Error fetching country list:", error);
        setCountryList(["United States", "India", "China", "United Kingdom"]);
      }
    };
    fetchCountries();
  }, []);

  useEffect(() => {
    if (isOpen) {
      if (savedLocations.length === 1 && savedLocations[0] === "Global") {
        setIsGlobal(true);
        setSelectedCountries([]);
      } else {
        setIsGlobal(false);
        setSelectedCountries(savedLocations);
      }
      setSearchTerm("");
    }
  }, [isOpen, savedLocations]);

  const handleGlobalClick = () => {
    const newIsGlobal = !isGlobal;
    setIsGlobal(newIsGlobal);
    if (newIsGlobal) {
      setSelectedCountries([]);
    }
  };

  const handleCountryChange = (countryName) => {
    setIsGlobal(false);

    setSelectedCountries((prev) =>
      prev.includes(countryName)
        ? prev.filter((c) => c !== countryName)
        : [...prev, countryName]
    );
  };

  const handleClear = () => {
    setIsGlobal(false);
    setSelectedCountries([]);
  };

  const handleSaveAndClose = () => {
    if (isGlobal) {
      onSave(["Global"]);
    } else {
      onSave(selectedCountries);
    }
    onClose();
  };

  const isModalValid = isGlobal || selectedCountries.length > 0;

  const filteredCountries = useMemo(() => {
    if (searchTerm === "") {
      return countryList;
    }
    return countryList.filter((country) =>
      country.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [countryList, searchTerm]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose} title="Close">
          &times;
        </button>
        <h3>Select Geographic Region</h3>

        <div className="checkbox-group">
          <label className="checkbox-row global-checkbox">
            <input
              type="checkbox"
              checked={isGlobal}
              onChange={handleGlobalClick}
            />
            Global
          </label>
        </div>

        <div className="multiselect-separator">
          <span>OR</span>
        </div>

        <input
          type="text"
          className="modal-search-input"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          disabled={isGlobal}
        />

        <div
          className="country-multiselect-list"
          style={{ opacity: isGlobal ? 0.5 : 1 }}
        >
          {countryList.length === 0 ? (
            <p className="loading-countries">Loading countries...</p>
          ) : (
            filteredCountries.map((country) => (
              <label className="checkbox-row" key={country}>
                <input
                  type="checkbox"
                  checked={selectedCountries.includes(country)}
                  onChange={() => handleCountryChange(country)}
                  disabled={isGlobal}
                />
                {country}
              </label>
            ))
          )}
          {filteredCountries.length === 0 && countryList.length > 0 && (
            <p className="loading-countries">No countries found.</p>
          )}
        </div>

        {!isModalValid && (
          <div className="modal-warning">
            Please select 'Global' or at least one country.
          </div>
        )}

        <div className="modal-actions">
          <button className="secondary-btn" onClick={handleClear}>
            Clear
          </button>
          <button
            className="primary-btn"
            onClick={handleSaveAndClose}
            disabled={!isModalValid}
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
