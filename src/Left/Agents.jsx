import "./Agents.css";
import React from "react";

const agentsData = [
  {
    id: "lit-monitor",
    title: "Literature Monitor ☆",
    description: "Tracking 12 topics, 3 new alerts",
  },
  {
    id: "reg-assistant",
    title: "Regulatory Assistant ☆",
    description: "Ready for compliance queries",
  },
];

function AgentStatus({ title, description }) {
  return (
    <div className="card-status">
      <h6 className="status-title">
        <div className="green-dot"></div> {title}
      </h6>
      <p className="status-desc">{description}</p>
    </div>
  );
}

export default function Agents({ isOpen, onClick }) {
  const contentId = "agents-content-panel";

  return (
    <div className="agents-card">
      <button
        type="button"
        className="card-header"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <h4 className="card-heading">AI Agents</h4>
        <span
          className={`accordion-icon ${isOpen ? "open" : ""}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      <div
        id={contentId}
        role="region"
        className={`accordion-content ${isOpen ? "open" : ""}`}
      >
        {agentsData.map((agent) => (
          <AgentStatus
            key={agent.id}
            title={agent.title}
            description={agent.description}
          />
        ))}
      </div>
    </div>
  );
}
