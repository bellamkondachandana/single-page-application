
import React, { useState } from "react";

function App() {
  // Generate 100 employee records
  const [employees] = useState(
    Array.from({ length: 100 }, (_, index) => ({
      id: index + 1,
      name: `Employee ${index + 1}`,
      email: `employee${index + 1}@gmail.com`,
      salary: 20000 + (index + 1) * 500,
      department: index % 2 === 0 ? "IT" : "HR"
    }))
  );

  // Current page
  const [currentPage, setCurrentPage] = useState(1);

  // 10 employees per page
  const recordsPerPage = 10;

  // Total pages
  const totalPages = Math.ceil(
    employees.length / recordsPerPage
  );

  // Calculate indexes
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  // Employees for current page
  const currentRecords = employees.slice(
    firstIndex,
    lastIndex
  );

  // Previous page
  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Next page
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Details</h2>

      <h4>Total Employees: {employees.length}</h4>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%"
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {currentRecords.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.salary}</td>
              <td>{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      {/* Pagination */}

      <button
        onClick={previousPage}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          style={{
            margin: "5px",
            backgroundColor:
              currentPage === index + 1 ? "blue" : "lightgray",
            color:
              currentPage === index + 1 ? "white" : "black"
          }}
        >
          {index + 1}
        </button>
      ))}

      <button
        onClick={nextPage}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

      <p>
        Showing {firstIndex + 1} to{" "}
        {Math.min(lastIndex, employees.length)} of{" "}
        {employees.length} records
      </p>
    </div>
  );
}

export default App;
