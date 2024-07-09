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
  const auth = useAuth();

  async function handleSubmit(e) {
    const form = e.currentTarget;
    e.preventDefault();
    setDisplay(false);

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    setValidated(true);
    const formData = new FormData(e.target);
    const formDataObj = Object.fromEntries(formData.entries());

    const invalid = auth.loginAction(formDataObj);
    if (invalid) {
      setValidated(false);
      setDisplay(true);
    }
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit} validated={validated} noValidate>
        <Row className="mt-3 d-flex justify-content-center">
          <Col xs="10" lg="4">
            <Alert
              show={display}
              variant="danger"
              onClose={() => setDisplay(false)}
              dismissible
              closeVariant="black"
            >
              Incorrect Email or Password!
            </Alert>
          </Col>
        </Row>
        <Row className="mt-3">
          <Form.Group
            as={Col}
            lg="5"
            controlId="validationCustom01"
            className="mx-auto mb-3"
          >
            <FloatingLabel controlId="floatingInput" label="Email address">
              <Form.Control
                type="email"
                name="email"
                placeholder="name@example.com"
                autoComplete="on"
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid Email address
              </Form.Control.Feedback>
            </FloatingLabel>
          </Form.Group>
        </Row>
        <Row>
          <Form.Group
            as={Col}
            lg="5"
            controlId="validationCustom01"
            className="mx-auto"
          >
            <FloatingLabel controlId="floatingPassword" label="Password">
              <Form.Control
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="on"
                required
              />
            </FloatingLabel>
          </Form.Group>
        </Row>

        <Row className="mt-3">
          <Col lg="7" className="d-flex flex-row-reverse">
            <Button
              className="ms-3 pe-4 ps-4"
              as={Link}
              to="/signup"
              variant="success"
            >
              Sign Up
            </Button>
            <Button type="submit" className="pe-4 ps-4">
              Login
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default Login;
