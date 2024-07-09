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
  const [displayError, setDisplayError] = useState(false);
  const auth = useAuth();
  const [isLoading, setLoading] = useState(false);

  async function handleSubmit(e) {
    const form = e.currentTarget;
    e.preventDefault();
    setDisplay(false);
    setDisplayError(false);
    setLoading(true);

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      setLoading(false);
      return;
    }
    setValidated(true);
    const formData = new FormData(e.target);
    const formDataObj = Object.fromEntries(formData.entries());

    const invalid = await auth.loginAction(formDataObj);
    if (invalid) {
      setValidated(false);
      setDisplay(true);
      setLoading(false);
    } else {
      setDisplayError(true);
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
              show={displayError}
              variant="warning"
              onClose={() => setDisplayError(false)}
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
              show={display}
              variant="danger"
              onClose={() => setDisplay(false)}
              dismissible
            >
              Incorrect Email or Password!
            </Alert>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col xs="0" lg="3" />
          <Form.Group as={Col} lg="5" controlId="emailInput" className="mb-3">
            <FloatingLabel controlId="emailLabel" label="Email address">
              <Form.Control
                type="email"
                name="email"
                placeholder="name@example.com"
                autoComplete="on"
                disabled={isLoading}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid Email address
              </Form.Control.Feedback>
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
