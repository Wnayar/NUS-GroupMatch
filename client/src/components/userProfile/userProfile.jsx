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
import Footer from "../general/footer";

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
    const res = await protectedFetch("/user/profile", navigate);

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
    <div>
      <Navigationbar />
      <Container fluid>
        {show && (
          <ProfileUpdateForm
            user={user}
            setUser={setUser}
            handleClose={handleClose}
            show={show}
          />
        )}
        <Row className="justify-content-center mt-5">
          <Col lg="4" xs="11" className="bg-white rounded pt-5">
            <Row className="justify-content-center">
              <Col lg="2" xs="4">
                <div>
                  <Image src={`/ProfileIcons/${user.profileIcon}`} fluid />
                </div>
              </Col>
            </Row>
            <Row>
              <Col
                title={user.displayName || user.username}
                className="fs-2 fw-semibold d-flex justify-content-center overflow-hidden"
              >
                {user.displayName || user.username}
              </Col>
            </Row>
            <Row>
              <Col className="d-flex justify-content-center">
                <div className="text-muted"> @{user.username}</div>
              </Col>
            </Row>
            <Row className="mt-1">
              <Col className="d-flex justify-content-center">
                <CourseAndYear course={user.course} year={user.year} />
              </Col>
            </Row>
            <Row className="mt-4">
              <Col className="fw-medium d-flex justify-content-center">
                Contact
              </Col>
            </Row>
            <Row className="mt-2">
              <Col className="d-flex justify-content-center">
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
            <Row className="mt-2">
              <Col className="d-flex justify-content-center">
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
            <Row className="mt-4">
              <Col className="fw-medium d-flex justify-content-center">
                About
              </Col>
            </Row>
            <Row className="mt-3">
              <Col className="d-flex justify-content-center">
                {user.bio || <em>Introduce Yourself Here!</em>}
              </Col>
            </Row>
            <Row className="mt-5">
              <Col className="d-flex justify-content-center pb-4">
                <Button onClick={handleShow} variant="outline-secondary">
                  Edit Profile
                </Button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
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
      setUser(values);
      const response = await protectedFetch(`/user/profile/update`, navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (response.success) {
        handleClose();
      }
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
          <Modal backdrop="static" show={props.show} onHide={handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>Edit Profile</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="3">
                  Profile Icon
                </Form.Label>
                <Col>
                  <Form.Control
                    type="text"
                    name="profileIcon"
                    value={values.profileIcon}
                    onChange={handleChange}
                  />
                </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label column lg="3" xs="4">
                  Display Name
                </Form.Label>
                <Col>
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
                  About
                </Form.Label>
                <Col lg="10">
                  <Form.Control
                    as="textarea"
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
                  Username
                </Form.Label>
                <div className="col-sm-auto">
                  <Form.Control
                    name="username"
                    readOnly
                    disabled
                    value={values.username}
                  />
                </div>
              </Form.Group>
              <Form.Group as={Row} controlId="telegramInput" className="mb-3">
                <Form.Label column lg="2">
                  Telegram <em className="text-muted"> (optional) </em>
                </Form.Label>
                <Col lg="8">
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
                <Col lg="3">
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
                  Email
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

  if (course && year !== 0) {
    return (
      <div title={course} className="text-muted" id="courseText">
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

export default UserProfile;
