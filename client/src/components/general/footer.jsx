import "./footer.css";
import Container from "react-bootstrap/Container";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import protectedFetch from "../protectedFetch";

const Footer = () => {
  const navigate = useNavigate();

  const [validated, setValidated] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const [show, setShow] = useState(false);

  const handleShow = () => {
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setShowAlert(false);
    setValidated(false);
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

      // if feedback field contains only spaces
      if (formDataObj.feedback.trim() == "") {
        setShowAlert("Feedback cannot be blank spaces");
        setValidated(false);
        return;
      }

      // if user tried to send request with modified type of feedback outside of what was given
      if (
        formDataObj.typeOfFeedback !== "General Improvements" &&
        formDataObj.typeOfFeedback !== "Bugs Found"
      ) {
        setShowalert("Invalid type of feedback");
        setValidated(false);
        return;
      }

      // username will be taken from backend for the person who reported
      const response = await protectedFetch("/feedback", navigate, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formDataObj),
      });
      console.log(response.message);

      if (response.success) {
        handleClose();
        setValidated(false);
      } else if (response.message) {
        setShowAlert(response.message);
        setValidated(false);
      } else {
        throw response;
      }
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <Container>
      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Feedback</Modal.Title>
        </Modal.Header>
        {showAlert && (
          <Alert variant="warning">
            <b>
              <p>{showAlert}</p>
            </b>
            <p>Please ensure you have valid feedback.</p>
          </Alert>
        )}

        <Form onSubmit={handleReportSubmit} noValidate validated={validated}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="formBasicSem">
              <Form.Label>
                <b>Type of Feedback</b>
              </Form.Label>
              <Form.Select
                aria-label="Default select example"
                name="typeOfFeedback"
              >
                <option value="General Improvements">
                  General Improvements
                </option>
                <option value="Bugs Found">Bugs Found</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3" controlId="reportReason">
              <Form.Label>Feedback:</Form.Label>
              <Form.Control
                as="textarea"
                name="feedback"
                rows={3}
                autoFocus
                required
              />
              <Form.Control.Feedback type="invalid">
                Please provide some feedback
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
      <div>
        <br></br>
        <br></br>
        <br></br>
      </div>
      <footer>
        <p>
          {" "}
          <small>
            &copy; 2024 NUS GroupMatch &nbsp;
            <span className="divider">|</span> &nbsp;
            <span>Icons made by Freepik from www.flaticon.com</span>
            &nbsp; <span className="divider">|</span> &nbsp;
            <span className="feedBack" onClick={handleShow}>
              Feedback
            </span>
          </small>
        </p>
      </footer>
    </Container>
  );
};

export default Footer;
