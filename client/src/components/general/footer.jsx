import "./footer.css";
import Container from "react-bootstrap/Container";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";

const Footer = () => {
  const [show, setShow] = useState(false);

  const handleShow = () => {
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
  };

  async function handleReportSubmit(e) {

  }

  return (
    <Container>
            <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Feedback</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleReportSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="reportUser">
              <Form.Label>Feel free to share feedback or report any bugs!</Form.Label>
    
            </Form.Group>
            <Form.Group className="mb-3" controlId="reportReason">
              <Form.Label>Feedback:</Form.Label>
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
      <div>
        <br></br>
        <br></br>
        <br></br>
      </div>
      <footer>
        <p>
          &copy; 2024 NUS GroupMatch &nbsp; <span className="divider">|</span> &nbsp;{" "}
          <span className="feedBack" onClick={handleShow}>
            Feedback
          </span>
        </p>
      </footer>
    </Container>
  );
};

export default Footer;
