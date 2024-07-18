import { useState } from "react";
import { useAuth } from "../../wrapper/AuthProvider";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import FloatingLabel from "react-bootstrap/esm/FloatingLabel";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";

const Login = () => {
  const [validated, setValidated] = useState(false);
  const [display, setDisplay] = useState(false);
  const [serverError, setserverError] = useState(false);
  const [serverPending, setserverPending] = useState(false);
  const [banned, setBanned] = useState(false);
  const auth = useAuth();
  const [isLoading, setLoading] = useState(false);

  let timeoutID;
  async function handleSubmit(e) {
    const form = e.currentTarget;
    e.preventDefault();
    setserverError(false);
    setDisplay(false);
    setLoading(true);
    setserverPending(false);
    setBanned(false);

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      setLoading(false);
      return;
    }
    timeoutID = setTimeout(() => setserverPending(true), 3000);
    setValidated(true);
    const formData = new FormData(e.target);
    const formDataObj = Object.fromEntries(formData.entries());

    const result = await auth.loginAction(formDataObj);
    if (result.invalid) {
      setValidated(false);
      clearTimeout(timeoutID);
      setserverPending(false);
      setDisplay(true);
      setLoading(false);
    } else if (result.banned) {
      clearTimeout(timeoutID);
      setserverPending(false);
      setLoading(false);
      setBanned(true);
    } else {
      clearTimeout(timeoutID);
      setserverPending(false);
      setserverError(true);
      setValidated(false);
      setLoading(false);
    }
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit} validated={validated} noValidate>
        <Row className="mt-3">
          <Col xs="0" lg="3" />
          <Col xs="12" lg="5">
            <Alert
              show={serverError}
              variant="warning"
              onClose={() => setserverError(false)}
              dismissible
            >
              Something went Wrong! Please try again later.
            </Alert>
          </Col>
        </Row>
        <Row>
          <Col xs="0" lg="3" />
          <Col xs="12" lg="5">
            <Alert
              show={serverPending}
              variant="info"
              onClose={() => setserverPending(false)}
              dismissible
            >
              Server starting up...Please Wait...
            </Alert>
          </Col>
        </Row>
        <Row>
          <Col xs="0" lg="3" />
          <Col xs="12" lg="5">
            <Alert
              show={banned}
              variant="danger"
              onClose={() => setBanned(false)}
              dismissible
            >
              Your Email has been banned!
            </Alert>
          </Col>
        </Row>
        <Row>
          <Col xs="0" lg="3" />
          <Col xs="12" lg="5">
            <Alert
              show={display}
              variant="danger"
              onClose={() => setDisplay(false)}
              dismissible
            >
              Incorrect Credentials!
            </Alert>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col xs="0" lg="3" />
          <Form.Group as={Col} lg="5" controlId="emailInput" className="mb-3">
            <FloatingLabel
              controlId="emailLabel"
              label="Email address or Username"
            >
              <Form.Control
                type="text"
                name="emailOrUsername"
                placeholder="name@example.com"
                autoComplete="on"
                disabled={isLoading}
                required
              />
            </FloatingLabel>
          </Form.Group>
        </Row>
        <Row>
          <Col xs="0" lg="3" />
          <Form.Group as={Col} lg="5" controlId="passwordInput">
            <FloatingLabel controlId="passwordLabel" label="Password">
              <Form.Control
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="on"
                disabled={isLoading}
                required
              />
              <Form.Control.Feedback type="invalid">
                Password is Empty
              </Form.Control.Feedback>
            </FloatingLabel>
          </Form.Group>
        </Row>

        <Row className="mt-3">
          <Col xs="0" lg="3" />
          <Col lg="7">
            <Button type="submit" disabled={isLoading} className="pe-4 ps-4">
              {isLoading ? "Loading…" : "Login"}
            </Button>
            <Button
              type="null"
              className="ms-3 pe-4 ps-4"
              as={Link}
              to="/signup"
              disabled={isLoading}
              variant="success"
            >
              Sign Up
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default Login;
