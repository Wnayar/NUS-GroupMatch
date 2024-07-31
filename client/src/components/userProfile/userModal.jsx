import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import { Oval } from "react-loading-icons";
import "./css/userModal.css";

const UserModal = (props) => {
  const handleClose = props.handleClose;
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [userNotFound, setUserNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  const [showReport, setShowReport] = useState(false);
  const [showReportButton, setShowReportButton] = useState(false);
  const handleCloseReport = () => {
    setShowReport(false);
    setShowAlertModal(false);
    setValidated(false);
  };
  const handleShowReport = () => {
    setShowReport(true);
    setShowAlert(false);
  };

  const [validated, setValidated] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  async function handleReportSubmit(e) {
    try {
      e.preventDefault();
      setShowAlert(false);

      const form = e.currentTarget;

      if (form.checkValidity() === false) {
        e.stopPropagation();
        setValidated(true);
        return;
      }

      setValidated(true);

      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData.entries());

      // if reason field is blank
      if (!formDataObj.reason) {
        setShowAlertModal("Reason cannot be empty");
        // alert("Reason cannot be empty");
        setValidated(false);
        return;
      }

      // if reason field contains only spaces
      if (formDataObj.reason.trim() == "") {
        setShowAlertModal("Reason cannot be blank spaces");
        // alert("Reason cannot be blank spaces");
        setValidated(false);
        return;
      }

      // protected fetch to report a user
      // note here the user.username is used instead of the form which has the display name
      let response = await protectedFetch("/reportUser", navigate, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userToBeReported: user.username,
          reason: formDataObj.reason,
        }),
      });

      if (response.success) {
        setShowAlert(response.message);
        // alert(response.message);
      } else {
        throw response;
      }
      // handleClose();
      handleCloseReport();
    } catch (err) {
      console.error(err.message);
    }
  }
  async function fetchData() {
    const res = await protectedFetch(`/view/${props.username}`, navigate);

    if (res.viewer === props.username || res.userNotFound) {
      setShowReportButton(false);
    }

    // hide report button if viewing admin account
    else if (props.username === import.meta.env.VITE_ADMIN_USER) {
      setShowReportButton(false);
    } else {
      setShowReportButton(true);
    }

    if (res.userNotFound) {
      setLoading(false);
      setUserNotFound(true);
      setUser({
        profileIcon: "",
        displayName: "",
        username: "",
        bio: "",
        telegramHandle: "",
        year: 0,
        course: "",
        email: "",
      });
    } else if (!user.username) {
      const userFromServer = res.user;
      setUser({
        profileIcon: userFromServer.profileIcon,
        displayName: userFromServer.displayName,
        username: userFromServer.username,
        bio: userFromServer.bio,
        telegramHandle: userFromServer.telegramHandle,
        year: userFromServer.year,
        course: userFromServer.course,
        email: userFromServer.email,
      });
      setLoading(false);
    } else if (res.errorMessage) {
      throw new Error(res.errorMessage);
    }
  }

  useEffect(() => {
    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, [navigate, showAlertModal, showAlert]);

  return (
    <Modal size="sm" show={props.show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {user.displayName
            ? user.displayName
            : user.username
              ? user.username
              : "User: " + props.username + " Not Found"}
        </Modal.Title>
      </Modal.Header>
      {loading && (
        <div className="text-center">
          <Oval stroke="	#2F4F4F" />
        </div>
      )}
      {showAlert && (
        <Alert variant="success">
          {/* <Alert.Heading>{showAlert}</Alert.Heading> */}
          <b>
            <p>{showAlert}</p>
          </b>
          <p>
            Report submitted: Thank you for helping to improve the NUS
            GroupMatch community.
          </p>
        </Alert>
      )}
      <Modal.Body id="modalBody">
        <Container>
          <Row>
            <Col>
              <Alert show={userNotFound} variant="warning">
                User Not Found! User: {props.username} may have been banned or
                deleted.
              </Alert>
            </Col>
          </Row>
          <Modal show={showReport} onHide={handleCloseReport} backdrop="static">
            <Modal.Header closeButton>
              <Modal.Title>Report User</Modal.Title>
            </Modal.Header>
            {showAlertModal && (
              <Alert variant="warning">
                <Alert.Heading>{showAlertModal}</Alert.Heading>
                <p>Please ensure you have a valid reason.</p>
              </Alert>
            )}
            <Form
              onSubmit={handleReportSubmit}
              noValidate
              validated={validated}
            >
              <Modal.Body>
                <Form.Group className="mb-3" controlId="reportUser">
                  <Form.Label>Report User:</Form.Label>
                  <Form.Control type="text" disabled value={user.displayName} />
                </Form.Group>
                <Form.Group className="mb-3" controlId="reportReason">
                  <Form.Label>Reason:</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="reason"
                    rows={3}
                    autoFocus
                    required
                  />
                </Form.Group>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseReport}>
                  Close
                </Button>
                <Button type="submit" variant="danger">
                  Report
                </Button>
              </Modal.Footer>
            </Form>
          </Modal>

          <Row>
            <Col xs="4" lg="5" className="d-flex justify-content-center">
              {user.username && (
                <Image src={`/ProfileIcons/${user.profileIcon}`} fluid />
              )}
            </Col>
            <Col className="align-self-end" lg="6" xs="6">
              <Row
                className="fs-2 fw-semibold overflow-auto"
                title={user.displayName || user.username}
              >
                {user.displayName || user.username}
              </Row>
              <Row>
                <div className="text-muted">
                  {user.username && "@" + user.username}
                </div>
              </Row>
            </Col>
          </Row>
          <Row className="mt-3">
            <Col className="d-flex justify-content-center">
              <CourseAndYear course={user.course} year={user.year} />
            </Col>
          </Row>
          {user.username && (
            <div>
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
            </div>
          )}
          <About bio={user.bio} />
        </Container>
      </Modal.Body>
      <Modal.Footer>
        {showReportButton && (
          <Button variant="danger" onClick={handleShowReport}>
            Report User
          </Button>
        )}
      </Modal.Footer>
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
          <Col className="d-flex justify-content-center mt-3 pe-4 ps-4">
            {about}
          </Col>
        </Row>
      </div>
    );
  }
};

export default UserModal;
