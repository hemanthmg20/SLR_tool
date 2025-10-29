import "../App.css";
import "./MidSummary.css";
import React, { useState } from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

import mockdata from "./data.json";

/*
const response = data[1];
const responseTitle = response[0];
const responseSummary = response[1];
const responseLimitations = response[2];
*/

/*
const mockSummaryData = {
  keyFindings: [
    "Large-scale RCTs (SUSTAIN, PIONEER series) demonstrate cardiovascular safety of semaglutide with MACE reduction of 26% vs placebo [1,2,3].",
    "Meta-analysis of 8 studies (n=19,241) shows significant reduction in cardiovascular death (HR 0.88, 95% CI 0.79–0.97) [4].",
    "Post-marketing surveillance data confirms favorable safety profile with no new cardiovascular signals [5,6].",
  ],
  limitations: [
    "Limited long-term data beyond 3 years for cardiovascular outcomes.",
    "Heterogeneity in patient populations across studies.",
  ],
};
*/

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-tabpanel-${index}`}
      aria-labelledby={`scrollable-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-tab-${index}`,
    "aria-controls": `scrollable-tabpanel-${index}`,
  };
}

export default function MidSummary() {
  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="mid-container">
      <div className="scroll-div">
        <Box sx={{ bgcolor: "transparent" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="scrollable auto tabs example"
            className="styled-tabs"
          >
            <Tab label="Source Articles (147)" {...a11yProps(0)} />
            <Tab label="AI Summary" {...a11yProps(1)} />
          </Tabs>
        </Box>
      </div>

      <TabPanel value={value} index={0}>
        <div className="mid-sub-container">
          <h3 className="summary-heading">Source Articles</h3>
          {/* <p>A list of 147 source articles would be displayed here...</p> */}

          <div className="grid-container">
            {mockdata.map((data, index) => (
              <Carddata key={index} carddata={data} />
            ))}
          </div>
        </div>
      </TabPanel>

      <TabPanel value={value} index={1}>
        <div className="mid-sub-container">
          <h3 className="summary-heading">AI-Generated Research Summary</h3>

          {/* 
              <h4 className="summary-subheading">Key Findings:</h4>
              <ul className="summary-list">
                {responseSummary.summary.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h4 className="summary-subheading">Limitations:</h4>
              <ul className="summary-list">
                {responseLimitations.limitations.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul> 
              */}

          <div className="options">
            <p className="option-title">Edit Options:</p>
            <div className="summary-btns">
              <button>Refine</button>
              <button>Edit</button>
              <button>Return Summary</button>
            </div>
          </div>

          <div className="options">
            <p className="option-title">Export Options:</p>
            <div className="summary-btns">
              <button>PDF Report</button>
              <button>Excel Data</button>
              <button>Citations Only</button>
            </div>
          </div>
        </div>
      </TabPanel>
    </div>
  );
}

function Carddata({ carddata }) {
  const name = carddata[0].name;
  const summary = carddata[1].summary;
  const limitations = carddata[2].limitations;
  return (
    <div className="card">
      <p>{name}</p>
      <p>Key Findings:</p>
      {summary.map((data, index) => (
        <ul key={index}>
          <li>{data}</li>
        </ul>
      ))}
      <p>Limitations:</p>
      {limitations.map((data, index) => (
        <ul key={index}>
          <li>{data}</li>
        </ul>
      ))}
    </div>
  );
}
