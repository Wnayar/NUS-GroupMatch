import { useEffect, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";

const OtherUserProfile = () => {
  const [validated, setValidated] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  // needed showVar to make it falsely to postive, so as to not show for a split secodn then disappear
  const [showVar, setShowVar] = useState(false);
  const params = useParams();
  const [user, setUser] = useState({
    username: params.username,
    bio: "",
    telegramHandle: "",
    yearOfStudy: "",
    course: "",
    email: "",
    owner: false,
  });
  const navigate = useNavigate();
  const location = useLocation();

  const [show, setShow] = useState(false);
  const handleClose = () => {
    setShow(false);
    setShowAlertModal(false);
    setValidated(false);
  };
  const handleShow = () => {
    setShow(true);
    setShowAlert(false);
  };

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
      const response = await protectedFetch("/reportUser", navigate, {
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

      handleClose();
    } catch (err) {
      console.error(err.message);
    }
  }

  async function fetchData() {
    const username = user.username;
    const res = await protectedFetch(`/view/${username}`, navigate);

    if (res.message) {
      alert(res.message);
    } else if (res.errorMessage) {
      throw new Error(res.errorMessage);
    } else {
      const userFromServer = res.user;
      if (userFromServer.username === res.viewer) {
        setUser(() => ({
          username: userFromServer.username,
          bio: userFromServer.bio,
          telegramHandle: userFromServer.telegramHandle,
          yearOfStudy: userFromServer.yearOfStudy,
          course: userFromServer.course,
          email: userFromServer.email,
          owner: true,
        }));
        setShowVar(() => false);
      } else {
        setUser(() => ({
          username: userFromServer.username,
          bio: userFromServer.bio,
          telegramHandle: userFromServer.telegramHandle,
          yearOfStudy: userFromServer.yearOfStudy,
          course: userFromServer.course,
          email: userFromServer.email,
          owner: false,
        }));
        // hide report button if viewing admin account
        if (userFromServer.username === import.meta.env.VITE_ADMIN_USER) {
          setShowVar(() => false);
        } else {
          setShowVar(() => true);
        }
      }
    }
  }

  useEffect(() => {
    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, [user.username, showAlertModal, showAlert]);

  return (
    <div className="container" style={{ position: "relative", top: "50px" }}>
      {showAlert && (
        <Alert variant="success" dismissible>
          <Alert.Heading>{showAlert}</Alert.Heading>
          <p>
            Report submitted: Thank you for helping to improve the NUS
            GroupMatch community.
          </p>
        </Alert>
      )}
      <div className="row">
        <div className="col-1 pt-2">
          <button
            onClick={() => navigate(-1)}
            style={{ border: "none", background: "transparent" }}
          >
            <img src="/arrow-left.svg" alt="Bootstrap" width="32" height="32" />
          </button>
        </div>
        <div className="col-11 pt-2">
          <h1>
            {user.username}
            {user.owner && (
              <Link to="update" state={user}>
                <img
                  id="updateProfileIcon"
                  src="/pencil-fill.svg"
                  alt="Bootstrap"
                  width="20"
                  height="20"
                  style={{ position: "relative", bottom: "10px" }}
                />
              </Link>
            )}
          </h1>
        </div>
      </div>
      <div className="row">
        <div className="col-1"> </div>
        <div className="col-11">
          <img
            src="/envelope-fill.svg"
            alt="Bootstrap"
            width="25"
            height="25"
          />
          {" " + user.email}
          <img
            src="/telegram.svg"
            alt="Bootstrap"
            width="25"
            height="25"
            className="ms-1"
          />
          @{user.telegramHandle}
        </div>
      </div>
      <div className="row mt-2">
        <div className="col-1"></div>
        <div className="col-7">
          <em> Course: </em> {user.course}, Year {user.yearOfStudy}
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-1"></div>
        <div className="col-9">
          <em> Bio: </em>
          {user.bio}
        </div>
        <div className="col-2"></div>
      </div>
      <div className="row mt-5">
        <div className="col-1"></div>
        <div className="col-9">
          {showVar && !user.owner && (
            <Button variant="danger" onClick={handleShow}>
              Report User
            </Button>
          )}
        </div>
      </div>
      <Modal show={show} onHide={handleClose} backdrop="static">
        {showAlertModal && (
          <Alert variant="danger">
            <Alert.Heading>{showAlertModal}</Alert.Heading>
            <p>Please ensure you have a valid reason.</p>
          </Alert>
        )}
        <Modal.Header closeButton>
          <Modal.Title>Report</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleReportSubmit} noValidate validated={validated}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="reportUser">
              <Form.Label>Report User:</Form.Label>
              <Form.Control type="text" disabled value={user.username} />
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
              <Form.Control.Feedback type="invalid">
                Please provide a reason
              </Form.Control.Feedback>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button type="submit" variant="danger">
              Report
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default OtherUserProfile;
