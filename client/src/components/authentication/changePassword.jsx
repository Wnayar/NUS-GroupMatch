import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import * as formik from "formik";
import { Field } from "formik";
import protectedFetch from "../protectedFetch";

const ChangePassword = () => {
  const { Formik } = formik;
  const navigate = useNavigate();
  const [savedPassword, setsavedPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setLoading] = useState(false);

  function checkCurrentPassword(value) {
    let error;

    if (!value) {
      error = "Required";
    }

    return error;
  }

  function checkNewPassword(value) {
    let error;
    if (!value) {
      error = "Required";
    } else if (value.length < 8) {
      error = "Password must be at least 8 characters long";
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
      error = "Passwords do not match";
    }

    return error;
  }

  async function handleSubmit(values, { setFieldError, resetForm }) {
    try {
      setSuccess(false);
      setLoading(true);
      const response = await protectedFetch("/user/changepassword", navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      if (response.invalid) {
        setLoading(false);
        setFieldError("currPassword", "Wrong Password");
      } else if (response.samePassword) {
        setLoading(false);
        setFieldError(
          "newPassword",
          "New password is the same as old password",
        );
        setFieldError("confirmPassword", " ");
      } else if (response.success) {
        setSuccess(true);
        resetForm();
        setLoading(false);
      } else {
        throw new Error(response.errorMessage);
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <Navigationbar />
      <Container >
        <Row className="mt-3 justify-content-center">
          <Col xs="8" sm="6" md="5" lg="4">
            <Alert
              show={success}
              variant="success"
              onClose={() => setSuccess(false)}
              dismissible
            >
              New Password Saved!
            </Alert>
          </Col>
        </Row>
                <br></br>
        <h4 className="generalHeader">
          <b>Change Password</b>
        </h4>
        <div className="generalHeader">
          <h5>Keep your account secure!</h5>
        </div>
        <Row className="justify-content-center mt-4">
          <Col lg="5" md="7" sm="10" xs="11" className="bg-white rounded mt-5 pe-5">
            <Formik
              onSubmit={handleSubmit}
              initialValues={{
                currPassword: "",
                newPassword: "",
                confirmPassword: "",
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form onSubmit={handleSubmit} noValidate>
                  <Form.Group
                    as={Row}
                    controlId="currPassword"
                    className="mt-4"
                  >
                    <Form.Label
                      column
                      lg="5"
                      xs="6"
                      controlId="currPasswordLabel"
                      className="text-end"
                    >
                      Current Password
                    </Form.Label>
                    <Col lg="">
                      <Form.Control
                        type="password"
                        name="currPassword"
                        disabled={isLoading}
                        as={Field}
                        validate={checkCurrentPassword}
                        isInvalid={touched.currPassword && errors.currPassword}
                        value={values.currPassword}
                        onChange={handleChange}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.currPassword}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>
                  <Form.Group as={Row} controlId="newPassword" className="mt-4">
                    <Form.Label
                      column
                      lg="5"
                      xs="6"
                      controlId="newPasswordLabel"
                      className="text-end"
                    >
                      New Password
                    </Form.Label>
                    <Col>
                      <Form.Control
                        type="password"
                        name="newPassword"
                        disabled={isLoading}
                        as={Field}
                        validate={checkNewPassword}
                        isInvalid={touched.newPassword && errors.newPassword}
                        isValid={touched.newPassword && !errors.newPassword}
                        value={values.newPassword}
                        onChange={handleChange}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.newPassword}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>
                  <Form.Group
                    as={Row}
                    controlId="confirmPassword"
                    className="mt-4 mb-4"
                  >
                    <Form.Label
                      column
                      lg="5"
                      xs="6"
                      className="text-end"
                      controlId="confirmPasswordLabel"
                    >
                      Confirm Password
                    </Form.Label>
                    <Col>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        disabled={isLoading}
                        as={Field}
                        validate={checkConfirmPassword}
                        isInvalid={
                          touched.confirmPassword && errors.confirmPassword
                        }
                        isValid={
                          touched.confirmPassword && !errors.confirmPassword
                        }
                        value={values.confirmPassword}
                        onChange={handleChange}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.confirmPassword}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>
                  <Row className="mb-3">
                    <Col lg="5" xs="6" />
                    <Col lg="6" xs="6">
                      <Button
                        type="submit"
                        variant="success"
                        disabled={isLoading}
                      >
                        {isLoading ? "Loading…" : "Change Password"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              )}
            </Formik>
          </Col>
        </Row>
      </Container>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default ChangePassword;
