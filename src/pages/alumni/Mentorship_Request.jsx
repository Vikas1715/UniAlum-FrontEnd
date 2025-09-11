import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  ListGroup,
  Form,
  InputGroup,
  Badge,
  Image,
} from "react-bootstrap";

// ---------- Local Storage Helpers ----------
const loadMessages = () => {
  const data = localStorage.getItem("mentorshipMessages");
  return data ? JSON.parse(data) : {};
};
const saveMessages = (messages) => {
  localStorage.setItem("mentorshipMessages", JSON.stringify(messages));
};

// ---------- Avatar Helper ----------
const Avatar = ({ name, size = 40 }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "#0d6efd",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
      }}
    >
      {initials}
    </div>
  );
};

// ---------- Main Component ----------
const Mentorship_Request = () => {
  const [activeTab, setActiveTab] = useState("invitations");
  const [messages, setMessages] = useState(loadMessages());
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [students, setStudents] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Load students.json from public
  useEffect(() => {
    fetch("/students.json")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setInvitations(data.slice(0, 5)); // first 5 invitations
      })
      .catch((err) => console.error("Error loading students.json", err));
  }, []);

  // Save messages persistently
  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  // Send text message
  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedStudent) return;
    const updated = { ...messages };
    if (!updated[selectedStudent.id]) updated[selectedStudent.id] = [];
    updated[selectedStudent.id].push({
      type: "text",
      text: newMessage,
      sender: "alumni",
      time: new Date().toLocaleTimeString(),
    });
    setMessages(updated);
    setNewMessage("");
  };

  // Upload image/pdf
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && selectedStudent) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updated = { ...messages };
        if (!updated[selectedStudent.id]) updated[selectedStudent.id] = [];

        if (file.type === "application/pdf") {
          const blob = new Blob([reader.result], { type: "application/pdf" });
          const fileURL = URL.createObjectURL(blob);

          updated[selectedStudent.id].push({
            type: "pdf",
            fileName: file.name,
            fileURL,
            sender: "alumni",
            time: new Date().toLocaleTimeString(),
          });
        } else {
          updated[selectedStudent.id].push({
            type: "image",
            fileName: file.name,
            fileData: reader.result,
            sender: "alumni",
            time: new Date().toLocaleTimeString(),
          });
        }
        setMessages(updated);
      };

      if (file.type === "application/pdf") {
        reader.readAsArrayBuffer(file);
      } else {
        reader.readAsDataURL(file);
      }
    }
  };

  // Accept invite
  const handleAccept = (student) => {
    setInvitations((prev) => prev.filter((s) => s.id !== student.id));
    setMessages((prev) => ({ ...prev, [student.id]: [] }));
    setSelectedStudent(student);
    setActiveTab("messages");
  };

  // Reject invite
  const handleReject = (student) => {
    setInvitations((prev) => prev.filter((s) => s.id !== student.id));
  };

  // Delete a message
  const handleDeleteMessage = (studentId, index) => {
    const updated = { ...messages };
    updated[studentId].splice(index, 1);
    setMessages(updated);
  };

  // Filters for search
  const filteredMessages = Object.keys(messages).filter((id) => {
    const student = students.find((s) => s.id === id);
    if (!student) return false;
    const q = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(q) ||
      student.branch.toLowerCase().includes(q) ||
      student.admissionYear.toString().includes(q)
    );
  });

  const filteredInvitations = invitations.filter((student) => {
    const q = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(q) ||
      student.branch.toLowerCase().includes(q) ||
      student.admissionYear.toString().includes(q)
    );
  });

  return (
    <Container fluid className="p-4">
      {/* Toggle Buttons */}
      <div className="d-flex justify-content-center mb-4">
        <Button
          variant={activeTab === "messages" ? "primary" : "outline-primary"}
          className="me-5 px-4"
          onClick={() => setActiveTab("messages")}
        >
          Messages
        </Button>
        <Button
          variant={activeTab === "invitations" ? "success" : "outline-success"}
          className="ms-5 px-4"
          onClick={() => setActiveTab("invitations")}
        >
          Invitations <Badge bg="dark">{invitations.length}</Badge>
        </Button>
      </div>

      {/* Search Box */}
      <Row className="mb-3">
        <Col md={6} className="mx-auto">
          <Form.Control
            type="text"
            placeholder="Search by name, branch, or year..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Col>
      </Row>

      {/* Messages Section */}
      {activeTab === "messages" && (
        <Row>
          <Col md={3}>
            <Card>
              <Card.Header>Students</Card.Header>
              <ListGroup variant="flush">
                {filteredMessages.length === 0 && (
                  <ListGroup.Item>No active chats</ListGroup.Item>
                )}
                {filteredMessages.map((id) => {
                  const student = students.find((s) => s.id === id);
                  if (!student) return null;
                  return (
                    <ListGroup.Item
                      key={id}
                      action
                      active={selectedStudent?.id === student.id}
                      onClick={() => setSelectedStudent(student)}
                      className="d-flex align-items-center gap-2"
                    >
                      <Avatar name={student.name} size={32} />
                      {student.name}
                    </ListGroup.Item>
                  );
                })}
              </ListGroup>
            </Card>
          </Col>
          <Col md={9}>
            <Card className="h-100">
              <Card.Header>
                {selectedStudent
                  ? `Chat with ${selectedStudent.name}`
                  : "Select a student"}
              </Card.Header>
              <Card.Body
                style={{
                  height: "400px",
                  overflowY: "auto",
                  background: "#f8f9fa",
                }}
              >
                {selectedStudent &&
                  messages[selectedStudent.id] &&
                  messages[selectedStudent.id].map((msg, idx) => (
                    <div
                      key={idx}
                      className={`d-flex mb-2 ${
                        msg.sender === "alumni"
                          ? "justify-content-end"
                          : "justify-content-start"
                      }`}
                    >
                      <div
                        className={`p-2 rounded ${
                          msg.sender === "alumni"
                            ? "bg-primary text-white"
                            : "bg-light"
                        }`}
                        style={{ maxWidth: "70%" }}
                      >
                        {msg.type === "text" && <div>{msg.text}</div>}
                        {msg.type === "image" && (
                          <Image
                            src={msg.fileData}
                            alt={msg.fileName}
                            thumbnail
                            style={{
                              maxWidth: "200px",
                              maxHeight: "200px",
                              objectFit: "cover",
                            }}
                          />
                        )}
                        {msg.type === "pdf" && (
                          <div>
                            <div className="fw-bold mb-1">{msg.fileName}</div>
                            <div className="d-flex gap-1">
                              <Button
                                size="sm"
                                variant="light"
                                className="py-0 px-2"
                                onClick={() =>
                                  window.open(msg.fileURL, "_blank")
                                }
                              >
                                Preview
                              </Button>
                              <a
                                href={msg.fileURL}
                                download={msg.fileName}
                                className="btn btn-sm btn-secondary py-0 px-2"
                              >
                                Download
                              </a>
                            </div>
                          </div>
                        )}
                        <div className="d-flex justify-content-between align-items-center mt-1">
                          <small className="text-muted">{msg.time}</small>
                          <Button
                            size="sm"
                            variant="danger"
                            className="py-0 px-2"
                            onClick={() =>
                              handleDeleteMessage(selectedStudent.id, idx)
                            }
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </Card.Body>
              {selectedStudent && (
                <Card.Footer>
                  <InputGroup>
                    <Form.Control
                      type="text"
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                    />
                    <Form.Control
                      type="file"
                      onChange={handleFileUpload}
                      style={{ maxWidth: "200px" }}
                    />
                    <Button onClick={handleSendMessage}>Send</Button>
                  </InputGroup>
                </Card.Footer>
              )}
            </Card>
          </Col>
        </Row>
      )}

      {/* Invitations Section */}
      {activeTab === "invitations" && (
        <Row>
          {filteredInvitations.length === 0 && (
            <p className="text-center mt-3">No pending invitations</p>
          )}
          {filteredInvitations.map((student) => (
            <Col md={4} className="mb-4" key={student.id}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <Avatar name={student.name} size={50} />
                    <div className="ms-3">
                      <h5 className="mb-1">{student.name}</h5>
                      <div className="text-muted small">
                        {student.branch} | {student.admissionYear}
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleAccept(student)}
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleReject(student)}
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="info"
                      onClick={() =>
                        window.open(
                          "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                          "_blank"
                        )
                      }
                    >
                      View Resume
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Mentorship_Request;
