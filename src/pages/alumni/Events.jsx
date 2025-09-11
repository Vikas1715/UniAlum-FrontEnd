// src/components/Events.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Form,
  InputGroup,
  Modal,
  ListGroup,
} from "react-bootstrap";
import { getAllAlumni } from "../../utils/storage";

const DUMMY_EVENTS = [
  {
    id: "evt1",
    title: "AI Workshop",
    description: "Workshop on latest AI techniques",
    startTime: "10:00",
    date: "2025-09-15",
    duration: "2h",
    tag: "Student Meet",
    mode: "Online",
    inviteesIds: [], // we will fill dynamically from alumni
  },
  {
    id: "evt2",
    title: "Alumni Networking",
    description: "Connect with alumni of CSE",
    startTime: "14:00",
    date: "2025-09-12",
    duration: "3h",
    tag: "Alumni Only",
    mode: "Offline",
    inviteesIds: [],
  },
  {
    id: "evt3",
    title: "Career Guidance",
    description: "Interactive session with mentors",
    startTime: "09:00",
    date: "2025-09-20",
    duration: "1.5h",
    tag: "Student Meet",
    mode: "Online",
    inviteesIds: [],
  },
  {
    id: "evt4",
    title: "Coding Hackathon",
    description: "Compete with other students",
    startTime: "11:30",
    date: "2025-09-18",
    duration: "4h",
    tag: "Student Meet",
    mode: "Offline",
    inviteesIds: [],
  },
  {
    id: "evt5",
    title: "Tech Talk",
    description: "Discussion on Cloud Computing",
    startTime: "16:00",
    date: "2025-09-16",
    duration: "2h",
    tag: "Alumni Only",
    mode: "Online",
    inviteesIds: [],
  },
  {
    id: "evt6",
    title: "Startup Pitch",
    description: "Pitch your startup idea",
    startTime: "13:00",
    date: "2025-09-22",
    duration: "2.5h",
    tag: "Student Meet",
    mode: "Offline",
    inviteesIds: [],
  },
  {
    id: "evt7",
    title: "Blockchain Seminar",
    description: "Learn about blockchain technology",
    startTime: "10:30",
    date: "2025-09-19",
    duration: "2h",
    tag: "Student Meet",
    mode: "Online",
    inviteesIds: [],
  },
  {
    id: "evt8",
    title: "AI Ethics Panel",
    description: "Panel discussion on AI ethics",
    startTime: "15:00",
    date: "2025-09-17",
    duration: "1.5h",
    tag: "Alumni Only",
    mode: "Offline",
    inviteesIds: [],
  },
];

const Events = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const [filterMode, setFilterMode] = useState("All");
  const [sortOption, setSortOption] = useState("date");
  const [responses, setResponses] = useState({}); // store accept/reject per event
  const [alumniList, setAlumniList] = useState([]);
  const [modalShow, setModalShow] = useState(false);
  const [selectedAttendees, setSelectedAttendees] = useState([]);
  const [attendeeDetails, setAttendeeDetails] = useState(null);
  const [detailsModalShow, setDetailsModalShow] = useState(false);

  useEffect(() => {
    const alumni = getAllAlumni();
    setAlumniList(alumni);

    // Assign some alumni IDs to each event randomly
    const updatedEvents = DUMMY_EVENTS.map((evt, idx) => {
      const numInvitees = Math.min(3, alumni.length);
      const inviteesIds = alumni
        .slice(idx, idx + numInvitees)
        .map((a) => a.id);
      return { ...evt, inviteesIds };
    });
    setEvents(updatedEvents);
  }, []);

  const handleAccept = (id) => {
    setResponses((prev) => ({ ...prev, [id]: "accepted" }));
  };

  const handleReject = (id) => {
    setResponses((prev) => ({ ...prev, [id]: "rejected" }));
  };

  const openAttendees = (inviteesIds) => {
    const attendees = alumniList.filter((a) => inviteesIds.includes(a.id));
    setSelectedAttendees(attendees);
    setModalShow(true);
  };

  const openAttendeeDetails = (attendee) => {
    setAttendeeDetails(attendee);
    setDetailsModalShow(true);
  };

  const filteredEvents = events
    .filter((evt) =>
      evt.title.toLowerCase().includes(search.toLowerCase()) ||
      evt.description.toLowerCase().includes(search.toLowerCase())
    )
    .filter((evt) => filterTag === "All" || evt.tag === filterTag)
    .filter((evt) => filterMode === "All" || evt.mode === filterMode)
    .sort((a, b) => {
      if (sortOption === "date") return new Date(a.date) - new Date(b.date);
      if (sortOption === "time") return a.startTime.localeCompare(b.startTime);
      if (sortOption === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <Container className="my-4">
      {/* Search & Filters */}
      <Row className="mb-3">
        <Col md={4}>
          <InputGroup>
            <Form.Control
              placeholder="Search by title/description"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={2}>
          <Form.Select value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
            <option value="All">All Tags</option>
            <option value="Alumni Only">Alumni Only</option>
            <option value="Student Meet">Student Meet</option>
          </Form.Select>
        </Col>
        <Col md={2}>
          <Form.Select value={filterMode} onChange={(e) => setFilterMode(e.target.value)}>
            <option value="All">All Modes</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </Form.Select>
        </Col>
        <Col md={2}>
          <Form.Select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="time">Sort by Time</option>
            <option value="title">Sort by Title</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Event Cards */}
      <Row xs={1} md={2} lg={2} className="g-3">
        {filteredEvents.map((evt) => {
          const isAccepted = responses[evt.id] === "accepted";
          const isRejected = responses[evt.id] === "rejected";
          return (
            <Col key={evt.id}>
              <Card
                style={{
                  filter: isRejected ? "blur(2px)" : "none",
                  opacity: isRejected ? 0.6 : 1,
                }}
              >
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <Card.Title>{evt.title}</Card.Title>
                      <Badge bg={evt.tag === "Alumni Only" ? "info" : "secondary"} className="me-2">
                        {evt.tag}
                      </Badge>
                      <Badge bg={evt.mode === "Online" ? "success" : "warning"}>
                        {evt.mode}
                      </Badge>
                    </div>
                    {isAccepted && (
                      <Badge bg="success" className="p-2">
                        Accepted
                      </Badge>
                    )}
                    {isRejected && (
                      <Badge bg="danger" className="p-2">
                        Rejected
                      </Badge>
                    )}
                  </div>

                  <Card.Text className="mt-2">{evt.description}</Card.Text>
                  <Card.Text>
                    <strong>Date:</strong> {evt.date} <br />
                    <strong>Time:</strong> {evt.startTime} <br />
                    <strong>Duration:</strong> {evt.duration}
                  </Card.Text>

                  <div className="d-flex gap-2 mt-2">
                    {!isAccepted && !isRejected && (
                      <>
                        <Button variant="success" onClick={() => handleAccept(evt.id)}>
                          Accept
                        </Button>
                        <Button variant="danger" onClick={() => handleReject(evt.id)}>
                          Reject
                        </Button>
                      </>
                    )}
                    <Button variant="primary" onClick={() => openAttendees(evt.inviteesIds)}>
                      View Attendees
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Attendees Modal */}
      <Modal show={modalShow} onHide={() => setModalShow(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Attendees</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ListGroup>
            {selectedAttendees.map((att) => {
              const initials = att.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase();
              return (
                <ListGroup.Item key={att.id} className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        backgroundColor: "#0d6efd",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      {initials}
                    </div>
                    {att.name}
                  </div>
                  <Button size="sm" variant="outline-primary" onClick={() => openAttendeeDetails(att)}>
                    View Details
                  </Button>
                </ListGroup.Item>
              );
            })}
          </ListGroup>
        </Modal.Body>
      </Modal>

      {/* Attendee Details Modal */}
      <Modal show={detailsModalShow} onHide={() => setDetailsModalShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Attendee Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {attendeeDetails && (
            <div>
              <p><strong>Name:</strong> {attendeeDetails.name}</p>
              <p><strong>Email:</strong> {attendeeDetails.email}</p>
              <p><strong>Phone:</strong> {attendeeDetails.phone}</p>
              <p><strong>Branch:</strong> {attendeeDetails.branch}</p>
              <p><strong>Graduation Year:</strong> {attendeeDetails.graduationYear}</p>
              <p><strong>Company:</strong> {attendeeDetails.company}</p>
              <p><strong>Position:</strong> {attendeeDetails.position}</p>
              <p><strong>Skills:</strong> {attendeeDetails.skills.join(", ")}</p>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Events;
