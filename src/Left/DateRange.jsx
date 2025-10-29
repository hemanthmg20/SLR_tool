import { useState } from "react";
import "./DateRange.css";

export default function DateRange({ 
  isOpen, 
  onClick, 
  dateRange, 
  handleDateChange 
}) {
  const { start, end } = dateRange;
  
  const [showWarning, setShowWarning] = useState(false);
  
  let minEndDate = '';
  if (start) {
    const startDate = new Date(start);
    startDate.setDate(startDate.getDate() + 8); 
    minEndDate = startDate.toISOString().split('T')[0]; 
  }
  
  return (
    <div className="date-range-card">
      <div className="card-header" onClick={onClick}>
        <h4 className="card-heading">Date Range</h4>
        <span className={`accordion-icon ${isOpen ? 'open' : ''}`}>▼</span>
      </div>

      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        <div className="date-inputs">
          
          <div className="date-input-group">
            <label htmlFor="start-date">Start Date</label>
            <input
              type="date"
              id="start-date"
              value={start}
              onChange={(e) => {
                setShowWarning(false);
                handleDateChange('start', e.target.value);
              }}
              max={end || ''}
              onKeyDown={(e) => e.preventDefault()}
            />
          </div>

          <div className="date-input-group">
            <label htmlFor="end-date">End Date</label>
            <input
              type="date"
              id="end-date"
              value={end}
              onFocus={() => {
                if (start) {
                  setShowWarning(true);
                }
              }}
              onBlur={() => {
                setShowWarning(false);
              }}
              onChange={(e) => {
                setShowWarning(false);
                handleDateChange('end', e.target.value);
              }}
              min={minEndDate}
              onKeyDown={(e) => e.preventDefault()}
            />
          </div>
        </div>
        
        {showWarning && (
          <div className="date-helper-text">
            ℹ️ End date must be at least 8 days after the start date.
          </div>
        )}

      </div>
      
      {!isOpen && (start || end) && (
        <div className="card-summary">
          {start && <span className="filter-tag">Start: {start}</span>}
          {end && <span className="filter-tag">End: {end}</span>}
        </div>
      )}
    </div>
  );
}