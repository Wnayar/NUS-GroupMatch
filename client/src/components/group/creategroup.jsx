import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import React from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useState } from "react";

const CreateGroup = () => {
  const navigate = useNavigate();
  const [subjectInput, setSubjectInput] = useState(null);
  const [yearInput, setYearInput] = useState(null);
  const [semInput, setSemInput] = useState(null);
  const [tut, setTut] = useState(null);

  const handleSubjectInput = (e) => {
    setSubjectInput(e.target.value);
    setTut(e.target.value);
  };

  const handleYearInput = (e) => {
    setYearInput(e.target.value);
  };

  const handleSemesterInput = (e) => {
    setSemInput(e.target.value);
  };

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
            <Form.Control type="text" name="subject" placeholder="Subject" onChange={handleSubjectInput}/>
            <Form.Text className="text-muted" >
              Ensure subject has no blank spaces.
            </Form.Text>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicYear">
            <Form.Label>Academic Year</Form.Label>
            <Form.Select aria-label="Default select example" onChange={handleYearInput}>
              <option>Select Year</option>
              <option value="2024-2025">2024-2025</option>
              <option value="2023-2024">2023-2024</option>
            </Form.Select>
            <Form.Text className="text-muted">
              2024-2025 tutorial data will be available from 9th July 2024.
            </Form.Text>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicSem">
            <Form.Label>Semester</Form.Label>
            <Form.Select aria-label="Default select example" onChange={handleSemesterInput}>
              <option>Select Semester</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </Form.Select>
            <br></br>
          </Form.Group>
          <Form.Group className="mb-3" controlId="forormBasicTut">
            <Form.Label>Tutorial/Lab/Lecture</Form.Label>
            <Form.Select aria-label="Default select example">
              <option>Select class</option>
              <option value="NA">N/A</option>
              {tut && <option value="2">{subjectInput}</option>}
            </Form.Select>
            <Form.Text className="text-muted">
              Class data only avaible for NUS subjects.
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
