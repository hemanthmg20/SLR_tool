import React, { Component } from "react";
import Agents from "./Agents.jsx";
import Sources from "./Sources.jsx";
import Publications from "./Publications.jsx";
import DateRange from "./DateRange.jsx";
import Filters from "./Filters.jsx";
import DataCheckbox from "./Datacheckbox.jsx";

export default function AIagents({
  openStates,
  handleSectionClick,
  selectedFilters,
  handleFilterChange,
  selectedSources,
  handleSourceChange,
  selectedPublications,
  handlePublicationChange,
  dateRange,
  handleDateChange,
}) {
  const sections = [
    {
      id: "agents",
      Component: Agents,
      props: {},
    },
    {
      id: "filters",
      Component: Filters,
      props: { selectedFilters, handleFilterChange },
    },
    {
      id: "sources",
      Component: Sources,
      props: { selectedSources, handleSourceChange },
    },
    {
      id: "publications",
      Component: Publications,
      props: { selectedPublications, handlePublicationChange },
    },
    {
      id: "daterange",
      Component: DateRange,
      props: { dateRange, handleDateChange },
    },
    {
      id: "datacheckbox",
      Component: DataCheckbox,
      props: {}
    }
  ];

  return (
    <div className="left-container">
      {sections.map(({ id, Component, props }) => (
        <Component
          key={id}
          isOpen={openStates[id]}
          onClick={() => handleSectionClick(id)}
          {...props}
        />
      ))}
    </div>
  );
}
