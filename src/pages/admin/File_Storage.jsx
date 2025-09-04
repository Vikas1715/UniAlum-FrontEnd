import React from "react";

export default function File_Storage() {
  return (
    <div className="container mt-4">
      {/* Page Title */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1">File Storage</h2>
          <p className="text-muted small mb-0">
            Upload and manage files related to alumni, students, events, and
            donations.
          </p>
        </div>
        <button className="btn btn-primary w-100 w-md-auto">Upload File</button>
      </div>

      {/* File Table */}
      <div className="card shadow-sm">
        <div className="card-body table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Uploaded By</th>
                <th>Date Uploaded</th>
                <th>Actions</th>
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
                <td className="fw-bold text-primary text-nowrap">
                  View | Download
                </td>
              </tr>
              <tr>
                <td className="text-truncate" style={{ maxWidth: "200px" }}>
                  Event_Poster_Spring_Fair.jpg
                </td>
                <td className="text-muted">Image</td>
                <td className="text-muted">Admin User</td>
                <td className="text-muted">2024-02-20</td>
                <td className="fw-bold text-primary text-nowrap">
                  View | Download
                </td>
              </tr>
              <tr>
                <td className="text-truncate" style={{ maxWidth: "200px" }}>
                  Donation_Receipt_2023.pdf
                </td>
                <td className="text-muted">PDF</td>
                <td className="text-muted">Admin User</td>
                <td className="text-muted">2024-03-10</td>
                <td className="fw-bold text-primary text-nowrap">
                  View | Download
                </td>
              </tr>
              <tr>
                <td className="text-truncate" style={{ maxWidth: "200px" }}>
                  Student_Transcript_Ethan_Chen.pdf
                </td>
                <td className="text-muted">PDF</td>
                <td className="text-muted">Admin User</td>
                <td className="text-muted">2024-04-05</td>
                <td className="fw-bold text-primary text-nowrap">
                  View | Download
                </td>
              </tr>
              <tr>
                <td className="text-truncate" style={{ maxWidth: "200px" }}>
                  Alumni_Newsletter_May_2024.pdf
                </td>
                <td className="text-muted">PDF</td>
                <td className="text-muted">Admin User</td>
                <td className="text-muted">2024-05-01</td>
                <td className="fw-bold text-primary text-nowrap">
                  View | Download
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
