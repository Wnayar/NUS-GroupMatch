import { useEffect, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import "./userProfile.css";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

const UserProfile = () => {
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
  const [previousPage, setPreviousPage] = useState(location.state);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  async function handleReportSubmit(e) {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData.entries());

      // if reason field is blank
      if (!formDataObj.reason) {
        alert("Reason cannot be empty");
        return;
      }

      // protected fetch to report a user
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
        alert(response.message);
      } else {
        throw response;
      }

      handleClose();
    } catch (err) {
      console.error(err.message);
    }
  }

  useEffect(() => {
    async function fetchData() {
      const username = user.username;
      const res = await protectedFetch(`/user/${username}`, navigate);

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
          setShowVar(() => true);
        }
      }
    }

  useEffect(() => {
    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, [user.username]);

  return (
    <div className="container">
      <div className="row">
        <div className="col-1 pt-2">
          {(previousPage && (
            <Link to="/dashboard">
              <img
                src="/arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </Link>
          )) || (
            <button
              onClick={() => navigate(-1)}
              style={{ border: "none", background: "transparent" }}
            >
              <img
                src="/arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </button>
          )}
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
        <Modal.Header closeButton>
          <Modal.Title>Report User</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleReportSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="reportUser">
              <Form.Label>Report</Form.Label>
              <Form.Control type="text" disabled value={user.username} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="reportReason">
              <Form.Label>Reason</Form.Label>
              <Form.Control as="textarea" name="reason" rows={3} autoFocus />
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

export default UserProfile;
