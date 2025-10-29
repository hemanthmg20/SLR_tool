import mockdata from "../Middle/data.json";
import './DataCheckbox.css';

export default function DataCheckbox() {
  return (
    <div className="datacheckbox-card">
      <div className="card-header" >
        <h4 className="card-heading">Data Checkboxes</h4>
        {/* <span className={`accordion-icon ${isOpen ? "open" : ""}`}>▼</span> */}
      </div>

      <div >
        <div className="checkbox-list">
          {mockdata.map((data,index) => (
            <label className="checkbox-item" key={index}>
              <input
                type="checkbox"
                // checked={selectedPublications[pubName]}
                // onChange={() => handlePublicationChange(pubName)}
              />
              <span className="checkbox-label">{data[0].name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* {!isOpen && activePublications.length > 0 && (
        <div className="card-summary">
          {activePublications.map((pub) => (
            <span key={pub} className="filter-tag">
              {pub}
            </span>
          ))}
        </div>
      )} */}
    </div>
  );
}
