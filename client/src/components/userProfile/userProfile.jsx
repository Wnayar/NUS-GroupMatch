import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import * as formik from "formik";
import { Field } from "formik";
import "./userProfile.css";
import Navigationbar from "../general/navigationbar";

const UserProfile = () => {
  const [user, setUser] = useState({
    profileIcon: "",
    displayName: "",
    username: "",
    bio: "",
    telegramHandle: "",
    year: "",
    course: "",
    email: "",
  });
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  async function fetchData() {
    const res = await protectedFetch(`/user/profile`, navigate);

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
    <Container style={{ position: "relative", top: "56px" }} fluid>
      <Navigationbar />
      {show && (
        <ProfileUpdateForm
          user={user}
          setUser={setUser}
          handleClose={handleClose}
          show={show}
        />
      )}
      <Row className="mt-2">
        <Col xs="0" lg="3"></Col>
        <Col xs="4" lg="1" className="d-flex justify-content-center">
          <Image src={`/ProfileIcons/${user.profileIcon}`} fluid />
        </Col>
        <Col className="ps-1 align-self-end" lg="4" xs="6">
          <Row className="fs-1 fw-semibold">
            {user.displayName || user.username}
          </Row>
          <Row>
            <div className="text-muted"> @{user.username}</div>
          </Row>
          <Row>
            <CourseAndYear course={user.course} year={user.year} />
          </Row>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col xs="1" lg="4"></Col>

        <Col className="mt-lg-0 mt-4 order-4 order-lg-1" lg="4" xs="10">
          <Row className="bg-white rounded d-flex justify-content-center fw-medium pb-5">
            About
          </Row>
          <Row className="bg-white rounded h-100">
            <div className="d-flex justify-content-center">
              {user.bio || <em>Introduce Yourself Here!</em>}
            </div>
          </Row>
          <Row className="mt-4">
            <Button onClick={handleShow} variant="outline-secondary">
              Edit Profile
            </Button>
          </Row>
        </Col>

        <Col
          className="bg-white rounded mt-3 mt-lg-0 order-1 order-lg-3 h-25"
          lg="2"
          xs="10"
        >
          <Row className="d-flex justify-content-center fw-medium">Contact</Row>
          <Row className="mt-2">
            <div>
              <img
                src="/envelope-fill.svg"
                alt="Bootstrap"
                width="25"
                height="25"
                className="me-2 mb-1"
              />
              {user.email}
            </div>
          </Row>
          <Row className="mt-2">
            <div>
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
            </div>
          </Row>
        </Col>
        <Col xs="1" lg="1" className="order-2 order-lg-2"></Col>
        <Col xs="1" lg="0" className="order-3"></Col>
      </Row>

      <h1>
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
    </Container>
  );
};

const ProfileUpdateForm = (props) => {
  const { Formik } = formik;
  const user = props.user;
  const setUser = props.setUser;
  const handleClose = props.handleClose;
  const navigate = useNavigate();

  async function handleSubmit(values) {
    try {
      for (const prop in values) {
        if (prop !== "bio" && prop !== "year") {
          values[prop] = values[prop].trim();
        }
      }
      console.log(values);
      setUser(values);
      const response = await protectedFetch(`/user/profile/update`, navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
    } catch (err) {
      console.error(err);
    }
  }

  async function checkEmail(value) {
    try {
      let error;
      if (!value) {
        error = "Required";
      } else if (!value.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{1,4}$/g)) {
        error = "Please enter a valid Email Address";
      } else if (value !== user.email) {
        let response = await fetch("http://localhost:5050/checkEmail", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: value }),
        });
        response = await response.json();
        if (response.banned) {
          error = "This Email is banned";
        } else if (response.emailTaken) {
          error = "Email already exists!";
        }
      }
      return error;
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={{
        profileIcon: user.profileIcon || "businessman.png",
        displayName: user.displayName || user.username,
        bio: user.bio,
        username: user.username,
        email: user.email,
        telegramHandle: user.telegramHandle,
        year: user.year,
        course: user.course,
      }}
    >
      {({ handleSubmit, handleChange, values, touched, errors }) => (
        <Form onSubmit={handleSubmit} noValidate>
          <Modal show={props.show} onHide={handleClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>Edit Profile</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="4">
                  Profile Icon:
                </Form.Label>
                <Col lg="8">
                  <Form.Control
                    type="text"
                    name="profileIcon"
                    value={values.profileIcon}
                    onChange={handleChange}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="4" xs="4">
                  Display Name:
                </Form.Label>
                <Col lg="8">
                  <Form.Control
                    type="text"
                    name="displayName"
                    value={values.displayName}
                    onChange={handleChange}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="2" xs="3">
                  About:
                </Form.Label>
                <Col lg="10">
                  <Form.Control
                    type="text"
                    name="bio"
                    value={values.bio}
                    placeholder="Introduce Yourself!"
                    onChange={handleChange}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="2" xs="3">
                  Username:
                </Form.Label>
                <Col lg="10">
                  <Form.Control
                    name="username"
                    readOnly
                    disabled
                    value={values.username}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} controlId="telegramInput" className="mb-3">
                <Form.Label column lg="2">
                  Telegram: <em className="text-muted"> (optional) </em>
                </Form.Label>
                <Col lg="10">
                  <InputGroup>
                    <InputGroup.Text> @ </InputGroup.Text>
                    <Form.Control
                      type="text"
                      name="telegramHandle"
                      value={values.telegramHandle}
                      onChange={handleChange}
                    />
                  </InputGroup>
                </Col>
              </Form.Group>
              <Form.Group as={Row} controlId="courseInput" className="mb-3">
                <Form.Label column lg="2">
                  Course <em className="text-muted"> (optional) </em>
                </Form.Label>
                <Col>
                  <Form.Control
                    type="text"
                    name="course"
                    value={values.course}
                    onChange={handleChange}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} controlId="yearInput" className="mb-3">
                <Form.Label column lg="2">
                  Year <em className="text-muted"> (optional) </em>
                </Form.Label>
                <Col lg="5">
                  <InputGroup>
                    <Form.Select
                      name="year"
                      value={values.year}
                      onChange={handleChange}
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="0"> NA </option>
                    </Form.Select>
                  </InputGroup>
                </Col>
              </Form.Group>
              <Form.Group as={Row} controlId="emailInput" className="mb-3">
                <Form.Label column lg="2">
                  Email:
                </Form.Label>
                <Col>
                  <Form.Control
                    type="email"
                    name="email"
                    as={Field}
                    validate={checkEmail}
                    isInvalid={touched.email && errors.email}
                    isValid={touched.email && !errors.email}
                    value={values.email}
                    onChange={handleChange}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Col>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button variant="primary" onClick={handleSubmit}>
                Save Changes
              </Button>
            </Modal.Footer>
          </Modal>
        </Form>
      )}
    </Formik>
  );
};

const CourseAndYear = (props) => {
  const course = props.course;
  const year = props.year;

  if (course && year !== "0") {
    return (
      <div className="text-muted">
        {course} &#8226;
        <em> Year </em> {year}
      </div>
    );
  } else if (course || year !== "0") {
    if (course) {
      return <div className="text-muted">{course}</div>;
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

export default UserProfile;
