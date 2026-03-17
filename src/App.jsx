import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import AvailabilityPanel from "./AvailabilityPanel";

function App() {
  const [employee, setEmployee] = useState({
    name: "Ankit Raj",
    department: "CSE",
    available: true,
  });

  const toggleAvailability = () => {
    setEmployee((prev) => ({
      ...prev,
      available: !prev.available,
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Employee Information Viewer</h1>
      
      <EmployeeCard name={employee.name} department={employee.department} />

      <AvailabilityPanel
        available={employee.available}
        toggleAvailability={toggleAvailability}
      />
    </div>
  );
}

export default App;