import React from "react";
import { FaEye, FaDownload, FaPlus } from "react-icons/fa"; // optional icons
import bgImage from "../../assets/Bg-Image.jpg"; // adjust path if needed

export default function File_Storage() {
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
          {/* Page Title */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
            <div>
              <h2 className="fw-bold text-dark mb-1">📁 File Storage</h2>
              <p className="text-muted small mb-0">
                Upload and manage files related to alumni, students, events, and donations.
              </p>
            </div>
            <button className="btn btn-primary d-flex align-items-center gap-2 rounded-pill px-4 shadow-sm">
              <FaPlus /> Upload File
            </button>
          </div>

          {/* File Table */}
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
                    <th>File Name</th>
                    <th>Type</th>
                    <th>Uploaded By</th>
                    <th>Date Uploaded</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-truncate" style={{ maxWidth: "200px" }}>
                      Resume_Sophia_Brown.pdf
                    </td>
                    <td className="text-muted">PDF</td>
                    <td className="text-muted">Admin User</td>
                    <td className="text-muted">2024-01-15</td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button className="btn btn-info btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaEye /> View
                        </button>
                        <button className="btn btn-success btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaDownload /> Download
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-truncate" style={{ maxWidth: "200px" }}>
                      Event_Poster_Spring_Fair.jpg
                    </td>
                    <td className="text-muted">Image</td>
                    <td className="text-muted">Admin User</td>
                    <td className="text-muted">2024-02-20</td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button className="btn btn-info btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaEye /> View
                        </button>
                        <button className="btn btn-success btn-sm rounded-pill px-3 shadow-sm d-flex align-items-center gap-1">
                          <FaDownload /> Download
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Add more file rows here */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
