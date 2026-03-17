import React from "react";

function EmployeeCard({ name, department }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h2>Name: {name}</h2>
      <h3>Department: {department}</h3>
    </div>
  );
}

export default EmployeeCard;