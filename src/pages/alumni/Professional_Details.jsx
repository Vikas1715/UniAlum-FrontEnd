// src/pages/alumni/Professional_Details.jsx
import React, { useEffect, useState, useRef } from "react";
import { getAllAlumni, updateAlumnus } from "../../utils/storage";
import { fileToHash } from "../../utils/hash";

export default function Professional_Details({ alumniId }) {
  const [certsCollapsed, setCertsCollapsed] = useState(true);
  const [alumni, setAlumni] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [skillsInput, setSkillsInput] = useState("");
  const [showPersonalModal, setShowPersonalModal] = useState(false);
  const [personalDraft, setPersonalDraft] = useState({});
  const [certificates, setCertificates] = useState([]);
  const [newCert, setNewCert] = useState({
    title: "",
    issuer: "",
    credentialId: "",
    issueDate: "",
    expiryDate: "",
    file: null,
    fileDataUrl: "",
    hash: "",
    link: "",
  });
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    email: "",
    oldPassword: "",
    newPassword: "",
  });
  const fileRef = useRef();

  // Load alumni + certs
  useEffect(() => {
    const list = getAllAlumni();
    const found = list.find((a) => a.id === alumniId) || list[0];
    if (!found) return;

    setAlumni(found);
    setSkillsInput((found?.skills || []).join(","));
    setPasswordForm((prev) => ({ ...prev, email: found.email }));

    const certs = (found.certificates || [])
      .map((key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      })
      .filter(Boolean);
    setCertificates(certs);
  }, [alumniId]);

  if (!alumni) return <div>Loading...</div>;

  function initials(name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  async function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const hash = await fileToHash(file);
    const reader = new FileReader();
    const dataUrl = await new Promise((res) => {
      reader.onload = () => res(reader.result);
      reader.readAsDataURL(file);
    });
    setNewCert((prev) => ({
      ...prev,
      file,
      fileDataUrl: dataUrl,
      hash,
    }));
  }

  function resetNewCert() {
    setNewCert({
      title: "",
      issuer: "",
      credentialId: "",
      issueDate: "",
      expiryDate: "",
      file: null,
      fileDataUrl: "",
      hash: "",
      link: "",
    });
    if (fileRef.current) fileRef.current.value = "";
  }

  async function saveProfessional() {
    if (!alumni.company || !alumni.position) {
      alert("Company and Position are required!");
      return;
    }

    // Mandatory certificate validation
    if (!newCert.title || !newCert.issuer || !newCert.issueDate) {
      alert("Certificate Title, Issuer, and Issue Date are required!");
      return;
    }

    if (!newCert.link && !newCert.file) {
      alert(
        "Please provide either a verification link OR upload a certificate!"
      );
      return;
    }

    setLoadingVerify(true);

    try {
      const certId = Date.now().toString(36);
      const certKey = `cert_${alumni.id}_${certId}`;
      const certObj = {
        id: certId,
        title: newCert.title,
        issuer: newCert.issuer,
        credentialId: newCert.credentialId,
        issueDate: newCert.issueDate,
        expiryDate: newCert.expiryDate,
        fileName: newCert.file?.name || null,
        type: newCert.file?.type || null,
        dataUrl: newCert.fileDataUrl || null,
        hash: newCert.hash || null,
        link: newCert.link || null,
        deleteRequested: false,
      };

      localStorage.setItem(certKey, JSON.stringify(certObj));

      const updated = {
        ...alumni,
        skills: skillsInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        certificates: [...(alumni.certificates || []), certKey],
      };

      updateAlumnus(updated);
      setAlumni(updated);
      setCertificates((prev) => [...prev, certObj]);

      alert("✔️ Professional details updated! Sent for admin verification.");
      setEditing(false);
      resetNewCert();
    } catch (err) {
      console.error("Save error:", err);
      alert("⚠️ Could not save certificate.");
    } finally {
      setLoadingVerify(false);
    }
  }

  function requestDelete(certId) {
    const updatedCerts = certificates.map((c) =>
      c.id === certId ? { ...c, deleteRequested: true } : c
    );

    setCertificates(updatedCerts);
    localStorage.setItem(
      `cert_${alumni.id}_${certId}`,
      JSON.stringify(updatedCerts.find((c) => c.id === certId))
    );

    alert("🗑️ Delete request has been sent to admin.");
  }

  function submitPersonalEdit() {
    setShowPersonalModal(false);
    alert("Your request has been sent to admin, wait for approval.");
  }

  function openPreview(cert) {
    const w = window.open("", "_blank", "width=800,height=600");
    if (cert.type?.startsWith("image/")) {
      w.document.write(`<img src="${cert.dataUrl}" style="max-width:100%">`);
    } else {
      w.document.write(
        `<embed src="${cert.dataUrl}" type="${cert.type}" width="100%" height="100%">`
      );
    }
  }

  function submitPasswordChange() {
    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      alert("Please fill both old and new passwords");
      return;
    }
    // Simulate password update
    alert("✅ Password updated successfully!");
    setShowPasswordModal(false);
    setPasswordForm({ ...passwordForm, oldPassword: "", newPassword: "" });
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f4f7fa", padding: "2rem" }}>
      <div className="container col-12 col-md-10 col-lg-8 mx-auto">
        {/* Profile Header */}
        <div
          className="text-center mb-4 p-4 rounded shadow-lg"
          style={{
            background: "linear-gradient(135deg, #6c63ff, #00c6ff)",
            color: "#fff",
          }}
        >
          <div className="d-flex flex-column align-items-center">
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "#fff",
                color: "#6c63ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: "bold",
                marginBottom: 10,
              }}
            >
              {initials(alumni.name)}
            </div>
            <h2>{alumni.name}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 bg-white shadow-sm rounded">
          {/* Personal Info */}
          <h5 className="mb-3 text-secondary">Personal Info (Locked)</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <strong>Name:</strong> {alumni.name}
            </div>
            <div className="col-md-6">
              <strong>Email:</strong> {alumni.email}
            </div>
            <div className="col-md-6">
              <strong>Phone:</strong> {alumni.phone}
            </div>
            <div className="col-md-6">
              <strong>Branch:</strong> {alumni.branch}
            </div>
            <div className="col-md-6">
              <strong>Graduation Year:</strong> {alumni.graduationYear}
            </div>
          </div>

          {/* Request Edits + Password Button */}
          <div className="d-flex gap-2 mb-4">
            <button
              className="btn btn-outline-secondary flex-fill"
              onClick={() => {
                setPersonalDraft(alumni);
                setShowPersonalModal(true);
              }}
            >
              Request Edits
            </button>
            <button
              className="btn btn-outline-primary flex-fill"
              onClick={() => setShowPasswordModal(true)}
            >
              Change Password
            </button>
          </div>

          {/* Professional Info */}
          <h5 className="mb-3 text-secondary">Professional Info</h5>
          <div className="mb-3">
            <label className="form-label fw-semibold">Company</label>
            <input
              disabled={!editing}
              className="form-control"
              value={alumni.company}
              onChange={(e) =>
                setAlumni({ ...alumni, company: e.target.value })
              }
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Position</label>
            <input
              disabled={!editing}
              className="form-control"
              value={alumni.position}
              onChange={(e) =>
                setAlumni({ ...alumni, position: e.target.value })
              }
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Skills</label>
            <textarea
              disabled={!editing}
              className="form-control"
              rows="3"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
            />
          </div>

          {/* Verification */}
          {editing && (
            <div className="mb-3 border rounded p-3">
              <h6 className="fw-bold">Verification Required</h6>
              <p className="small text-muted">
                Please provide either a verification link or upload a
                certificate.
              </p>

              <div className="mb-2">
                <label className="form-label">Verification Link</label>
                <input
                  className="form-control"
                  placeholder="https://..."
                  value={newCert.link}
                  onChange={(e) =>
                    setNewCert({ ...newCert, link: e.target.value })
                  }
                />
              </div>

              <div className="text-center my-2">OR</div>

              <div className="mb-2">
                <label className="form-label">Certificate Title</label>
                <input
                  className="form-control"
                  value={newCert.title}
                  onChange={(e) =>
                    setNewCert({ ...newCert, title: e.target.value })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Issuer</label>
                <input
                  className="form-control"
                  value={newCert.issuer}
                  onChange={(e) =>
                    setNewCert({ ...newCert, issuer: e.target.value })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Credential ID</label>
                <input
                  className="form-control"
                  value={newCert.credentialId}
                  onChange={(e) =>
                    setNewCert({ ...newCert, credentialId: e.target.value })
                  }
                />
              </div>
              <div className="mb-2 row">
                <div className="col">
                  <label className="form-label">Issued On *</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newCert.issueDate}
                    onChange={(e) =>
                      setNewCert({ ...newCert, issueDate: e.target.value })
                    }
                  />
                </div>
                <div className="col">
                  <label className="form-label">Expiry On</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newCert.expiryDate}
                    onChange={(e) =>
                      setNewCert({ ...newCert, expiryDate: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="mb-2">
                <label className="form-label">Upload Certificate</label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/pdf,image/*"
                  className="form-control"
                  onChange={handleFileUpload}
                />
              </div>
            </div>
          )}

          {/* Certificates */}
          <div className="mb-3 border rounded p-2 position-relative">
            <label className="form-label fw-semibold d-flex justify-content-between align-items-center">
              Uploaded Certificates
              <button
                className="btn btn-sm btn-outline-secondary"
                style={{
                  padding: "0 6px",
                  fontSize: 12,
                  lineHeight: "1",
                }}
                onClick={() => setCertsCollapsed(!certsCollapsed)}
              >
                {certsCollapsed ? "▼" : "▲"}
              </button>
            </label>
            {!certsCollapsed && (
              <div>
                {certificates.map((c) => (
                  <div
                    key={c.id}
                    className={`border p-2 rounded mb-2 ${
                      c.deleteRequested ? "opacity-50" : ""
                    }`}
                  >
                    <div>
                      <b>{c.title}</b> — {c.issuer}
                    </div>
                    {c.credentialId && <div>ID: {c.credentialId}</div>}
                    <div>
                      {c.issueDate && <>Issued: {c.issueDate}</>}{" "}
                      {c.expiryDate && <>| Expiry: {c.expiryDate}</>}
                    </div>
                    {c.link && (
                      <div>
                        <button
                          className="btn btn-link p-0"
                          onClick={() => {
                            let link = c.link;
                            // ensure absolute URL
                            if (!/^https?:\/\//i.test(link)) {
                              link = "http://" + link;
                            }
                            window.open(link, "_blank");
                          }}
                        >
                          Verification Link
                        </button>
                      </div>
                    )}
                    {c.hash && (
                      <small className="text-muted">
                        Hash: {c.hash.slice(0, 12)}...
                      </small>
                    )}
                    <div className="mt-2 d-flex gap-2">
                      {c.dataUrl && (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => openPreview(c)}
                        >
                          Preview
                        </button>
                      )}
                      {c.dataUrl && (
                        <a
                          href={c.dataUrl}
                          download={c.fileName || "certificate"}
                          className="btn btn-sm btn-outline-success"
                        >
                          Download
                        </a>
                      )}
                      {!c.deleteRequested && (
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => requestDelete(c.id)}
                        >
                          Request Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="text-center mt-3">
            {!editing ? (
              <button
                className="btn btn-primary px-4"
                onClick={() => setEditing(true)}
              >
                Edit Professional Details
              </button>
            ) : (
              <>
                <button
                  className="btn btn-success px-4 me-2"
                  onClick={saveProfessional}
                  disabled={loadingVerify}
                >
                  {loadingVerify ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    "Save & Verify"
                  )}
                </button>
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={() => {
                    setEditing(false);
                    resetNewCert();
                  }}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Personal Edit Modal */}
      {showPersonalModal && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5 className="mb-3">Request Personal Info Edit</h5>
              <div className="mb-2">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  value={personalDraft.name}
                  onChange={(e) =>
                    setPersonalDraft({ ...personalDraft, name: e.target.value })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  value={personalDraft.email}
                  onChange={(e) =>
                    setPersonalDraft({
                      ...personalDraft,
                      email: e.target.value,
                    })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  value={personalDraft.phone}
                  onChange={(e) =>
                    setPersonalDraft({
                      ...personalDraft,
                      phone: e.target.value,
                    })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Profile Photo</label>
                <input type="file" className="form-control" />
              </div>
              <div className="text-end">
                <button
                  className="btn btn-secondary me-2"
                  onClick={() => setShowPersonalModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={submitPersonalEdit}
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5 className="mb-3">Change Password</h5>
              <div className="mb-2">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  value={passwordForm.email}
                  disabled
                />
              </div>
              <div className="mb-2">
                <label className="form-label">Old Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={passwordForm.oldPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      oldPassword: e.target.value,
                    })
                  }
                />
              </div>
              <div className="mb-2">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    })
                  }
                />
              </div>
              <div className="text-end">
                <button
                  className="btn btn-secondary me-2"
                  onClick={() => setShowPasswordModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={submitPasswordChange}
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
