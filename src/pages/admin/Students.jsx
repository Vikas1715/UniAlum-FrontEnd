// src/pages/admin/Students.jsx
import React from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import bgImage from "../../assets/Bg-Image.jpg"; // adjust path if needed
import { FaSearch, FaEdit, FaBan, FaPlus } from "react-icons/fa";

const Students = () => {
  const students = [
    { name: "Owen Mitchell", branch: "Computer Science", interests: "AI, Machine Learning" },
    { name: "Chloe Sullivan", branch: "Electrical Engineering", interests: "Robotics, Control Systems" },
    { name: "Caleb Parker", branch: "Mechanical Engineering", interests: "Thermodynamics, Fluid Mechanics" },
    { name: "Emily Reed", branch: "Civil Engineering", interests: "Structural Analysis, Geotechnical Engineering" },
    { name: "Logan Brooks", branch: "Chemical Engineering", interests: "Process Design, Reaction Engineering" },
    { name: "Grace Coleman", branch: "Aerospace Engineering", interests: "Aerodynamics, Propulsion" },
    { name: "Henry Foster", branch: "Biomedical Engineering", interests: "Biomaterials, Biomechanics" },
    { name: "Lily Hughes", branch: "Industrial Engineering", interests: "Operations Research, Supply Chain Management" },
    { name: "Samuel Jenkins", branch: "Environmental Engineering", interests: "Water Resources, Air Quality" },
    { name: "Ella Knight", branch: "Materials Science and Engineering", interests: "Nanomaterials, Ceramics" },
  ];

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Fullscreen Background */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px) brightness(0.7)",
          zIndex: -1,
        }}
      ></div>

      {/* Foreground Content */}
      <div className="d-flex justify-content-center align-items-start pt-5">
        <div
          className="container rounded shadow-lg p-4"
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          {/* Page Title + Add Button */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
            <h2 className="fw-bold text-dark mb-0">👩‍🎓 Students</h2>
            <Button className="btn btn-primary d-flex align-items-center gap-2 rounded-pill px-4 shadow-sm">
              <FaPlus /> Add Student
            </Button>
          </div>

          {/* Search Bar */}
          <InputGroup className="mb-4 shadow-sm rounded">
            <InputGroup.Text id="search-icon" className="bg-light border-0">
              <FaSearch className="text-secondary" />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search students"
              aria-label="Search students"
              aria-describedby="search-icon"
              className="border-0 bg-light"
            />
          </InputGroup>

          {/* Students Table */}
          <div
            className="card border-0 shadow-sm rounded-3 overflow-hidden"
            style={{
              background: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div className="card-body table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark text-white">
                  <tr>
                    <th>Name</th>
                    <th>Branch</th>
                    <th>Interests</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, idx) => (
                    <tr key={idx}>
                      <td>{s.name}</td>
                      <td className="text-secondary">{s.branch}</td>
                      <td className="text-secondary">{s.interests}</td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-2 flex-wrap">
                          <Button variant="info" size="sm" className="rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                            <FaEdit /> Update
                          </Button>
                          <Button variant="danger" size="sm" className="rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                            <FaBan /> Deactivate
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;
