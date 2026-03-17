import React from 'react';

function AvailabilityPanel({ available, toggleAvailability }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Availability: {available ? "Available" : "Not Available"}</h2>
      <button onClick={toggleAvailability}>
        {available ? "Mark as Not Available" : "Mark as Available"}
      </button>
    </div>
  );
}

export default AvailabilityPanel;