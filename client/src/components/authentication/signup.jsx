import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../wrapper/AuthProvider";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import * as formik from "formik";
import { Field } from "formik";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";

const SignUp = () => {
  const auth = useAuth();
  const { Formik } = formik;
  const [savedPassword, setsavedPassword] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [serverError, setserverError] = useState(false);
  const [serverPending, setserverPending] = useState(false);
  const [validateEveryKey, setvalidateEveryKey] = useState(false);
  const [banned, setBanned] = useState(false);
  const [bannedEmails, setBannedEmails] = useState([]);

  async function checkUsername(value) {
    try {
      let error;
      value = value.trim();
      if (!value) {
        error = "Required";
      } else if (value.length > 22) {
        error = "Username must be less than 22 characters";
      } else {
        let response = await fetch("http://localhost:5050/checkUsername", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username: value }),
        });
        response = await response.json();
        if (response.usernameTaken) {
          setserverError(false);
          error = "Username Taken!";
        }
      }
      return error;
    } catch (err) {
      console.error(err.message);
      setserverError(true);
    }
  }

  async function checkEmail(value) {
    try {
      let error;
      if (!value) {
        error = "Required";
      } else if (!value.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{1,4}$/g)) {
        error = "Please enter a valid Email Address";
      } else if (bannedEmails.includes(value)) {
        error = "This email is banned!";
      } else {
        let response = await fetch("http://localhost:5050/checkEmail", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: value }),
        });
        response = await response.json();
        if (response.emailTaken) {
          setserverError(false);
          error = "Email already exists!";
        }
      }
      return error;
    } catch (err) {
      console.error(err.message);
      setserverError(true);
    }
  }

  function checkPassword(value) {
    let error;
    if (!value) {
      error = "Required";
    } else if (value.length < 8) {
      error = "Password must be at least 8 characters";
    } else {
      setsavedPassword(value);
    }

    return error;
  }

  function checkConfirmPassword(value) {
    let error;
    if (!value) {
      error = "Required";
    } else if (value !== savedPassword) {
      error = "Passwords must match";
    }

    return error;
  }

  let timeoutID;
  async function handleSubmit(values) {
    try {
      setBanned(false);
      setLoading(true);
      setserverError(false);
      setserverPending(false);

      for (const prop in values) {
        if (prop !== "password" && prop !== "confirmPassword") {
          values[prop] = values[prop].trim();
        }
      }

      timeoutID = setTimeout(() => setserverPending(true), 5000);
      let response = await fetch("http://localhost:5050/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      response = await response.json();
      if (response.success) {
        clearTimeout(timeoutID);
        setserverPending(false);
        const credentials = {
          emailOrUsername: values.email,
          password: values.password,
        };
        auth.loginAction(credentials);
      } else if (response.banned) {
        clearTimeout(timeoutID);
        setserverPending(false);
        setLoading(false);
        setBanned(true);
        setBannedEmails([...bannedEmails, values.email]);
      } else {
        throw response;
      }
    } catch (err) {
      console.error(err.message);
      clearTimeout(timeoutID);
      setLoading(false);
      setserverPending(false);
      setserverError(true);
    }
  }

  return (
    <Container>
      <Col>
        <Formik
          validateOnChange={validateEveryKey}
          onSubmit={handleSubmit}
          initialValues={{
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            telegramHandle: "",
            year: "",
            course: "",
          }}
        >
          {({ handleSubmit, handleChange, values, touched, errors }) => (
            <Form onSubmit={handleSubmit} noValidate>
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
                    show={banned}
                    variant="danger"
                    onClose={() => setBanned(false)}
                    dismissible
                  >
                    This email has been banned.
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
                <Form.Group
                  as={Col}
                  lg="3"
                  controlId="usernameInput"
                  className="mb-3"
                >
                  <Form.Label> Username</Form.Label>

                  <Form.Control
                    type="text"
                    name="username"
                    disabled={isLoading}
                    as={Field}
                    validate={checkUsername}
                    isInvalid={touched.username && errors.username}
                    isValid={touched.username && !errors.username}
                    value={values.username}
                    onChange={handleChange}
                    onClick={() => setvalidateEveryKey(true)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.username}
                  </Form.Control.Feedback>
                </Form.Group>
              </Row>
              <Row>
                <Col xs="0" lg="3" />
                <Form.Group
                  as={Col}
                  lg="3"
                  controlId="telegramInput"
                  className="mb-3"
                >
                  <Form.Label>
                    Telegram <em className="text-muted"> (optional) </em>
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text> @ </InputGroup.Text>
                    <Form.Control
                      type="text"
                      name="telegramHandle"
                      disabled={isLoading}
                      value={values.telegramHandle}
                      onChange={handleChange}
                      onClick={() => setvalidateEveryKey(false)}
                    />
                  </InputGroup>
                </Form.Group>
              </Row>
              <Row>
                <Col xs="0" lg="3" />
                <Form.Group as={Col} xs="8" lg="3" controlId="courseInput">
                  <Form.Label>
                    Course <em className="text-muted"> (optional) </em>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="course"
                    disabled={isLoading}
                    value={values.course}
                    onChange={handleChange}
                    onClick={() => setvalidateEveryKey(false)}
                  />
                </Form.Group>
                <Form.Group as={Col} xs="4" lg="2" controlId="yearInput">
                  <Form.Label>
                    Year <em className="text-muted"> (optional) </em>
                  </Form.Label>
                  <InputGroup>
                    <Form.Select
                      name="year"
                      value={values.year}
                      disabled={isLoading}
                      onChange={handleChange}
                      onClick={() => setvalidateEveryKey(false)}
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="0"> NA </option>
                    </Form.Select>
                  </InputGroup>
                </Form.Group>
              </Row>
              <Row className="mt-3">
                <Col xs="0" lg="3" />
                <Form.Group
                  as={Col}
                  lg="5"
                  controlId="emailInput"
                  className="mb-3"
                >
                  <Form.Label> Email </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    disabled={isLoading}
                    autoComplete="on"
                    as={Field}
                    validate={checkEmail}
                    isInvalid={touched.email && errors.email}
                    isValid={touched.email && !errors.email}
                    value={values.email}
                    onChange={handleChange}
                    onClick={() => setvalidateEveryKey(false)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>
              </Row>
              <Row>
                <Col xs="0" lg="3" />
                <Form.Group as={Col} xs="5" lg="2" controlId="passwordInput">
                  <Form.Label> Password </Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    disabled={isLoading}
                    as={Field}
                    validate={checkPassword}
                    isInvalid={touched.password && errors.password}
                    isValid={touched.password && !errors.password}
                    value={values.password}
                    onClick={() => setvalidateEveryKey(false)}
                    onChange={handleChange}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>
              </Row>
              <Row className="mt-3">
                <Col lg="3" xs="0" />
                <Form.Group
                  as={Col}
                  xs="5"
                  lg="2"
                  controlId="confirmPasswordInput"
                >
                  <Form.Label> Confirm Password </Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    disabled={isLoading}
                    as={Field}
                    validate={checkConfirmPassword}
                    isInvalid={
                      touched.confirmPassword && errors.confirmPassword
                    }
                    isValid={touched.confirmPassword && !errors.confirmPassword}
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onClick={() => setvalidateEveryKey(false)}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.confirmPassword}
                  </Form.Control.Feedback>
                </Form.Group>
              </Row>
              <Row className="mt-3">
                <Col xs="0" lg="3" />
                <Col lg="7">
                  <Button
                    type="submit"
                    variant="success"
                    disabled={isLoading}
                    className="pe-4 ps-4"
                  >
                    {isLoading ? "Loading…" : "Sign Up"}
                  </Button>
                  <Button
                    type="null"
                    disabled={isLoading}
                    className="ms-3 pe-4 ps-4"
                    as={Link}
                    to="/"
                  >
                    Back to Login Page
                  </Button>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </Col>
    </Container>
  );
};

export default SignUp;
