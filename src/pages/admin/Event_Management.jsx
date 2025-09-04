import React from "react";
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import bgImage from "../../assets/Bg-Image.jpg"; // adjust path if needed

export default function Event_Management() {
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
          {/* Page Heading */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
            <h2 className="fw-bold text-dark mb-0">📅 Event Management</h2>
            <button className="btn btn-primary d-flex align-items-center gap-2 rounded-pill px-4 shadow-sm">
              <FaPlus /> Add Event
            </button>
          </div>

          {/* Events Table */}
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
                    <th><FaCalendarAlt className="me-2" /> Event Name</th>
                    <th><FaMapMarkerAlt className="me-2" /> Location</th>
                    <th><FaCalendarAlt className="me-2" /> Date</th>
                    <th><FaUsers className="me-2" /> Participants</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Alumni Meet 2025</td>
                    <td>Auditorium Hall</td>
                    <td>2025-10-15</td>
                    <td>150</td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button className="btn btn-info btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaEdit /> Edit
                        </button>
                        <button className="btn btn-danger btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>Tech Talk Series</td>
                    <td>Seminar Room 2</td>
                    <td>2025-11-05</td>
                    <td>80</td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button className="btn btn-info btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaEdit /> Edit
                        </button>
                        <button className="btn btn-danger btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Add more event rows here */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
