import React from "react";
import { FaPlus, FaCheck, FaBan, FaEdit } from "react-icons/fa";
import bgImage from "../../assets/Bg-Image.jpg"; // adjust path if needed

export default function Alumni_Management() {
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
          filter: "blur(8px) brightness(0.7)", // blur + darken
          zIndex: -1,
        }}
      ></div>

      {/* Foreground Content with Glassmorphism */}
      <div className="d-flex justify-content-center align-items-start pt-5">
        <div
          className="container rounded shadow-lg p-4"
          style={{
            background: "rgba(255, 255, 255, 0.7)", // semi-transparent white
            backdropFilter: "blur(10px)", // glass effect
            WebkitBackdropFilter: "blur(10px)", // safari support
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          {/* Page Title + Add Button */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
            <h2 className="fw-bold text-dark mb-0">🎓 Alumni Management</h2>
            <button className="btn btn-primary d-flex align-items-center gap-2 rounded-pill px-4 shadow-sm">
              <FaPlus /> Add Alumni
            </button>
          </div>

          {/* Search & Filters */}
          <div className="row g-2 mb-4">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control shadow-sm"
                placeholder="🔍 Search alumni by name or email"
              />
            </div>
            <div className="col-md-3">
              <select className="form-select shadow-sm">
                <option>Branch</option>
                <option>Computer Science</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Engineering</option>
                <option>Civil Engineering</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select shadow-sm">
                <option>Year</option>
                <option>2018</option>
                <option>2019</option>
                <option>2020</option>
                <option>2021</option>
                <option>2022</option>
              </select>
            </div>
          </div>

          {/* Alumni Table */}
          <div
            className="card border-0 shadow-sm rounded-3 overflow-hidden"
            style={{
              background: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark text-white">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Branch</th>
                    <th>Year</th>
                    <th>Company</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-semibold">Owen Carter</td>
                    <td className="text-primary">owen.carter@email.com</td>
                    <td>Computer Science</td>
                    <td>2018</td>
                    <td>Tech Innovators Inc.</td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button className="btn btn-success btn-sm rounded-pill px-3 d-flex align-items-center gap-1 shadow-sm">
                          <FaCheck /> Approve
                        </button>
                        <button className="btn btn-warning btn-sm rounded-pill px-3 d-flex align-items-center gap-1 shadow-sm">
                          <FaBan /> Deactivate
                        </button>
                        <button className="btn btn-info btn-sm rounded-pill px-3 d-flex align-items-center gap-1 shadow-sm">
                          <FaEdit /> Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* More rows later */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
