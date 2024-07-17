import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Modal from "react-bootstrap/Modal";
import "./userModal.css";

const UserModal = (props) => {
  const handleClose = props.handleClose;
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  async function fetchData() {
    const res = await protectedFetch(`/view/${props.username}`, navigate);

    if (res.message) {
      alert(res.message);
    } else if (res.errorMessage) {
      throw new Error(res.errorMessage);
    } else if (!user.username) {
      const userFromServer = res.user;
      setUser({
        profileIcon: userFromServer.profileIcon,
        displayName: userFromServer.displayName,
        username: userFromServer.username,
        bio: userFromServer.bio,
        telegramHandle: userFromServer.telegramHandle,
        year: userFromServer.yearOfStudy,
        course: userFromServer.course,
        email: userFromServer.email,
      });
    }
  }

  useEffect(() => {
    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, [navigate, user]);

  return (
    <Modal size="sm" show={props.show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{props.username}</Modal.Title>
      </Modal.Header>
      <Modal.Body id="modalBody">
        <Container>
          <Row>
            <Col xs="4" lg="5" className="d-flex justify-content-center">
              <Image src={`/ProfileIcons/${user.profileIcon}`} fluid />
            </Col>
            <Col className="align-self-end" lg="6" xs="6">
              <Row
                className="fs-2 fw-semibold overflow-hidden"
                title={user.displayName || user.username}
              >
                {user.displayName || user.username}
              </Row>
              <Row>
                <div className="text-muted"> @{user.username}</div>
              </Row>
            </Col>
          </Row>
          <Row className="mt-3">
            <Col className="d-flex justify-content-center">
              <CourseAndYear course={user.course} year={user.year} />
            </Col>
          </Row>
          <Row className="mt-4 bg-white rounded d-flex justify-content-center fw-medium">
            Contact
          </Row>
          <Row className="bg-white rounded">
            <Col
              title={user.email}
              className="mt-2 d-flex justify-content-center overflow-hidden"
            >
              <img
                src="/envelope-fill.svg"
                alt="Bootstrap"
                width="25"
                height="25"
                className="me-2 mb-1"
              />
              {user.email}
            </Col>
          </Row>
          <Row className="bg-white rounded">
            <Col
              title={user.telegramHandle}
              className="mt-2 d-flex justify-content-center"
            >
              <img
                src="/telegram.svg"
                alt="Bootstrap"
                width="25"
                height="25"
                className="me-2 mb-1"
              />
              {(user.telegramHandle && "@" + user.telegramHandle) || (
                <em> -Not Specified-</em>
              )}
            </Col>
          </Row>
          <About bio={user.bio} />
        </Container>
      </Modal.Body>
      <Modal.Footer> </Modal.Footer>
    </Modal>
  );
};

const CourseAndYear = (props) => {
  const course = props.course;
  const year = props.year;

  if (course && year !== 0) {
    return (
      <div title={course} id="courseText" className="text-muted">
        <span>{course} </span>
        <span> &#8226;</span>
        <em> Year </em> {year}
      </div>
    );
  } else if (course || year !== 0) {
    if (course) {
      return (
        <div title={course} className="text-muted">
          {course}
        </div>
      );
    } else {
      return (
        <div className="text-muted">
          <em> Year </em> {year}
        </div>
      );
    }
  } else {
    return;
  }
};

const About = (props) => {
  const about = props.bio;
  if (about) {
    return (
      <div className="bg-white rounded mt-4">
        <Row className="d-flex justify-content-center fw-medium">About</Row>
        <Row className="pb-4">
          <Col className="d-flex justify-content-center mt-3">{about}</Col>
        </Row>
      </div>
    );
  }
};

export default UserModal;
