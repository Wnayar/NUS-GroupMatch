import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import React from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const CreateGroup = () => {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData.entries());
      // console.log(JSON.stringify(formDataObj));

      // field checking to optimize performance, reduce backend api calls
      // if groupName empty
      if (!formDataObj.groupName) {
        alert("GroupName cannot be empty");
        return;
      }
      // if subject is empty
      if (!formDataObj.subject) {
        alert("Subject cannot be empty");
        return;
      }
      // if groupName contaisn empty spaces
      if (formDataObj.groupName.indexOf(" ") >= 0) {
        alert("No blank spaces allowed for group Names");
        return;
      }
      // if subject contains empty spaces
      if (formDataObj.subject.indexOf(" ") >= 0) {
        alert("No blank spaces allowed for subjects");
        return;
      }

      let response = await protectedFetch("/createGroup", navigate, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formDataObj),
      });

      if (response.success) {
        navigate("/dashboard");
      } else if (response.message) {
        alert(response.message);
      } else {
        throw response;
      }
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <div>
      <Navigationbar />
      <Container>
        <br></br>
        <br></br>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicGroupName">
            <Form.Label>Group Name</Form.Label>
            <Form.Control
              type="text"
              name="groupName"
              placeholder="Enter group name"
            />
            <Form.Text className="text-muted">
              Ensure group name has no blank spaces.
            </Form.Text>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicSubject">
            <Form.Label>Subject</Form.Label>
            <Form.Control type="text" name="subject" placeholder="Subject" />
            <Form.Text className="text-muted">
              Ensure subject has no blank spaces.
            </Form.Text>
          </Form.Group>
          <br></br>
          <div className="text-center">
            <Button type="submit" variant="success">
              Create Group
            </Button>
          </div>
        </Form>
      </Container>
      <Footer />
    </div>
  );
};

export default CreateGroup;
