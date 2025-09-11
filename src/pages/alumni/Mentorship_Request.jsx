import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  ListGroup,
  Form,
  Card,
  Modal,
  Image,
} from "react-bootstrap";
import { getStudents } from "../../utils/studentStorage.js";

// Utility: get initials from name
const getInitials = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((n) => n[0]?.toUpperCase())
    .join("");
};

const MentorshipRequest = () => {
  const [students, setStudents] = useState([]);
  const [activeSection, setActiveSection] = useState("messages");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [detailsStudent, setDetailsStudent] = useState(null);

  // Load students from storage
  useEffect(() => {
    const data = getStudents();
    setStudents(data);
  }, []);

  // Send text message
  const handleSendMessage = () => {
    if (!selectedStudent || newMessage.trim() === "") return;

    const newMsg = {
      type: "text",
      content: newMessage,
      sender: "alumni",
      timestamp: new Date(),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedStudent.id]: [...(prev[selectedStudent.id] || []), newMsg],
    }));

    setNewMessage("");
  };

  // Send file (PDF/Image)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !selectedStudent) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const fileData = {
        type: file.type.includes("pdf") ? "pdf" : "image",
        name: file.name,
        content: event.target.result, // base64
        sender: "alumni",
        timestamp: new Date(),
      };

      setMessages((prev) => ({
        ...prev,
        [selectedStudent.id]: [...(prev[selectedStudent.id] || []), fileData],
      }));
    };

    reader.readAsDataURL(file);
  };

  // Preview PDF/Image in new window
  const handlePreview = (file) => {
    const newWindow = window.open();
    if (file.type === "pdf") {
      newWindow.document.write(
        `<embed src="${file.content}" type="application/pdf" width="100%" height="100%">`
      );
    } else if (file.type === "image") {
      newWindow.document.write(
        `<img src="${file.content}" alt="${file.name}" style="max-width:100%;height:auto;">`
      );
    }
  };

  // Download PDF/Image
  const handleDownload = (file) => {
    const link = document.createElement("a");
    link.href = file.content;
    link.download = file.name;
    link.click();
  };

  // Open student details modal
  const handleViewDetails = (student) => {
    setDetailsStudent(student);
    setShowDetails(true);
  };

  // Accept invitation
  const handleAccept = (student) => {
    alert(`Accepted invitation from ${student.name}`);
    setActiveSection("messages");
    setSelectedStudent(student);
  };

  // Reject invitation
  const handleReject = (student) => {
    alert(`Rejected invitation from ${student.name}`);
  };

  return (
    <Container fluid className="p-4">
      {/* Toggle Buttons */}
      <div className="d-flex mb-4">
        <Button
          variant={activeSection === "messages" ? "primary" : "outline-primary"}
          onClick={() => setActiveSection("messages")}
          className="me-3"
        >
          Messages
        </Button>
        <Button
          variant={
            activeSection === "invitations" ? "success" : "outline-success"
          }
          onClick={() => setActiveSection("invitations")}
        >
          Invitations
        </Button>
      </div>

      <Row>
        {/* Messages Section */}
        {activeSection === "messages" && (
          <>
            <Col md={3}>
              <ListGroup>
                {students.map((student) => (
                  <ListGroup.Item
                    key={student.id}
                    action
                    active={selectedStudent?.id === student.id}
                    onClick={() => setSelectedStudent(student)}
                  >
                    <div className="d-flex align-items-center">
                      {student.profileImage ? (
                        <Image
                          src={student.profileImage}
                          roundedCircle
                          width={40}
                          height={40}
                          className="me-2"
                        />
                      ) : (
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            backgroundColor: "#ccc",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: 8,
                          }}
                        >
                          {getInitials(student.name)}
                        </div>
                      )}
                      {student.name}
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>

            <Col md={9}>
              {selectedStudent ? (
                <Card>
                  <Card.Header>
                    Chat with {selectedStudent.name}
                  </Card.Header>
                  <Card.Body
                    style={{ height: "400px", overflowY: "auto" }}
                  >
                    {(messages[selectedStudent.id] || []).map(
                      (msg, index) => (
                        <div
                          key={index}
                          className={`mb-3 d-flex ${
                            msg.sender === "alumni"
                              ? "justify-content-end"
                              : "justify-content-start"
                          }`}
                        >
                          <div>
                            {msg.type === "text" ? (
                              <div
                                style={{
                                  padding: "10px",
                                  borderRadius: "12px",
                                  backgroundColor:
                                    msg.sender === "alumni"
                                      ? "#007bff"
                                      : "#e9ecef",
                                  color:
                                    msg.sender === "alumni"
                                      ? "white"
                                      : "black",
                                  maxWidth: "250px",
                                }}
                              >
                                {msg.content}
                              </div>
                            ) : msg.type === "pdf" ? (
                              <div
                                style={{
                                  padding: "10px",
                                  borderRadius: "12px",
                                  backgroundColor: "#f8f9fa",
                                  maxWidth: "250px",
                                }}
                              >
                                <strong>{msg.name}</strong>
                                <div className="mt-2 d-flex">
                                  <Button
                                    size="sm"
                                    variant="outline-primary"
                                    className="me-2"
                                    onClick={() => handlePreview(msg)}
                                  >
                                    Preview
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline-success"
                                    onClick={() => handleDownload(msg)}
                                  >
                                    Download
                                  </Button>
                                </div>
                              </div>
                            ) : msg.type === "image" ? (
                              <div>
                                <img
                                  src={msg.content}
                                  alt={msg.name}
                                  style={{
                                    maxWidth: "200px",
                                    borderRadius: "12px",
                                  }}
                                />
                                <div className="mt-2 d-flex">
                                  <Button
                                    size="sm"
                                    variant="outline-primary"
                                    className="me-2"
                                    onClick={() => handlePreview(msg)}
                                  >
                                    Preview
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline-success"
                                    onClick={() => handleDownload(msg)}
                                  >
                                    Download
                                  </Button>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      )
                    )}
                  </Card.Body>
                  <Card.Footer>
                    <Form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendMessage();
                      }}
                    >
                      <Row>
                        <Col md={9}>
                          <Form.Control
                            type="text"
                            placeholder="Type a message"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                          />
                        </Col>
                        <Col md={2}>
                          <Form.Control
                            type="file"
                            accept=".pdf,image/*"
                            onChange={handleFileUpload}
                          />
                        </Col>
                        <Col md={1}>
                          <Button type="submit">Send</Button>
                        </Col>
                      </Row>
                    </Form>
                  </Card.Footer>
                </Card>
              ) : (
                <p>Select a student to start chatting.</p>
              )}
            </Col>
          </>
        )}

        {/* Invitations Section */}
        {activeSection === "invitations" && (
          <Col md={12}>
            <Row>
              {students.map((student) => (
                <Col md={4} key={student.id} className="mb-4">
                  <Card>
                    <Card.Body className="text-center">
                      {student.profileImage ? (
                        <Image
                          src={student.profileImage}
                          roundedCircle
                          width={60}
                          height={60}
                          className="mb-2"
                        />
                      ) : (
                        <div
                          style={{
                            width: 60,
                            height: 60,
                            borderRadius: "50%",
                            backgroundColor: "#ccc",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "auto",
                            marginBottom: "10px",
                            fontSize: "18px",
                          }}
                        >
                          {getInitials(student.name)}
                        </div>
                      )}
                      <h5>{student.name}</h5>
                      <p>{student.college}</p>
                      <div className="d-flex justify-content-center">
                        <Button
                          size="sm"
                          variant="success"
                          className="me-2"
                          onClick={() => handleAccept(student)}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          className="me-2"
                          onClick={() => handleReject(student)}
                        >
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          variant="info"
                          onClick={() => handleViewDetails(student)}
                        >
                          View Details
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        )}
      </Row>

      {/* Modal for Student Details */}
      <Modal show={showDetails} onHide={() => setShowDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {detailsStudent && (
            <div className="text-center">
              {detailsStudent.profileImage ? (
                <Image
                  src={detailsStudent.profileImage}
                  roundedCircle
                  width={80}
                  height={80}
                  className="mb-3"
                />
              ) : (
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: "#ccc",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "auto",
                    marginBottom: "10px",
                    fontSize: "22px",
                  }}
                >
                  {getInitials(detailsStudent.name)}
                </div>
              )}
              <h5>{detailsStudent.name}</h5>
              <p>
                <strong>College:</strong> {detailsStudent.college}
              </p>
              <p>
                <strong>Branch:</strong> {detailsStudent.branch}
              </p>
              <p>
                <strong>Year:</strong> {detailsStudent.year}
              </p>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default MentorshipRequest;
