import { useState } from "react";
import "./App.css";
import AIagents from "./Left/AIagents.jsx";
import MainContent from "./Middle/MainContent.jsx";
import Header from "./Header/Header.jsx";

// import axios from "axios";

export default function App() {
  const [openStates, setOpenStates] = useState({
    agents: false,
    filters: true,
    sources: true,
    publications: true,
    daterange: false,
    datacheckbox:false
  });

  const [selectedFilters, setSelectedFilters] = useState({
    "Article Sources": true,
    "Conferences": false,
    "Internal Publications": false,
  });

  const [selectedSources, setSelectedSources] = useState({
    "PubMed (External)": true,
    "Embase (External)": false,
    "Internal Safety DB": false,
    "ClinicalTrials.gov": false,
    "SharePoint Docs": false,
  });

  const [selectedPublications, setSelectedPublications] = useState({
    "Systematic Reviews": false,
    "Meta-analyses": false,
    "Clinical Trials": false,
    "Observational Studies": false,
  });

  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [userSearch, setUserSearch] = useState("");
  const [savedLocations, setSavedLocations] = useState(["Global"]);
  const [showModal, setShowModal] = useState(false);

  const handleSectionClick = (sectionName) => {
    setOpenStates((prev) => ({ ...prev, [sectionName]: !prev[sectionName] }));
  };

  const handleFilterChange = (filterName) => {
    setSelectedFilters((prev) => ({ ...prev, [filterName]: !prev[filterName] }));
  };

  const handleSourceChange = (sourceName) => {
    setSelectedSources((prev) => ({ ...prev, [sourceName]: !prev[sourceName] }));
  };

  const handlePublicationChange = (pubName) => {
    setSelectedPublications((prev) => ({ ...prev, [pubName]: !prev[pubName] }));
  };

  const handleDateChange = (dateType, value) => {
    setDateRange((prev) => {
      const newRange = { ...prev, [dateType]: value };

      if (dateType === "start" && value) {
        const startDate = new Date(value);
        const minEndDate = new Date(value);
        minEndDate.setDate(startDate.getDate() + 8);

        if (newRange.end) {
          const endDate = new Date(newRange.end);
          if (endDate < minEndDate) {
            newRange.end = "";
          }
        }
      }

      return newRange;
    });
  };

  const handleSearch = async () => {
    const getActiveItems = (obj) => Object.keys(obj).filter((key) => obj[key]);

    const payload = {
      query: userSearch,
      locations: savedLocations,
      filters: getActiveItems(selectedFilters),
      sources: getActiveItems(selectedSources),
      publications: getActiveItems(selectedPublications),
      dateRange: dateRange,
    };

    console.log("Sending to API:", payload);
    setUserSearch("");

    try {
      // const response = await axios.post("YOUR_API_ENDPOINT_HERE", payload);
      // console.log(response);
      // setResponse(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div id="root">
      <Header />
      <main className="mockup-container">
        <aside className="mockup-left">
          <AIagents
            openStates={openStates}
            handleSectionClick={handleSectionClick}
            selectedFilters={selectedFilters}
            handleFilterChange={handleFilterChange}
            selectedSources={selectedSources}
            handleSourceChange={handleSourceChange}
            selectedPublications={selectedPublications}
            handlePublicationChange={handlePublicationChange}
            dateRange={dateRange}
            handleDateChange={handleDateChange}
          />
        </aside>
        
        <section className="mockup-middle">
          <MainContent
            userSearch={userSearch}
            setUserSearch={setUserSearch}
            savedLocations={savedLocations}
            setSavedLocations={setSavedLocations}
            showModal={showModal}
            setShowModal={setShowModal}
            handleSearch={handleSearch}
          />
        </section>
      </main>
    </div>
  );
}
