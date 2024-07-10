import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import React from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useState } from "react";
import { useEffect } from "react";
import Alert from "react-bootstrap/Alert";

const CreateGroup = () => {
  const navigate = useNavigate();
  const [subjectInput, setSubjectInput] = useState(null);
  const [yearInput, setYearInput] = useState("2024-2025");
  const [semInput, setSemInput] = useState(null);
  const [tut, setTut] = useState(null);

  useEffect(() => {
    if (subjectInput === null || subjectInput == "") {
      return;
    }
    if (yearInput === null || yearInput == "") {
      return;
    }
    if (semInput === null || semInput == "") {
      return;
    }
    handleClassNUSMods();
  }, [subjectInput, yearInput, semInput, tut]);

  const handleSubjectInput = (e) => {
    setSubjectInput(e.target.value);
  };

  const handleYearInput = (e) => {
    setYearInput(e.target.value);
  };

  const handleSemesterInput = (e) => {
    setSemInput(e.target.value);
  };

  async function handleClassNUSMods() {
    try {
      let response = await fetch(
        `https://api.nusmods.com/v2/${yearInput}/modules/${subjectInput.toUpperCase()}.json`,
      );
      response = await response.json();
      const sorterByDay = {
        monday: 1,
        tuesday: 2,
        wednesday: 3,
        thursday: 4,
        friday: 5,
        saturday: 6,
        sunday: 7,
      };
      let classNoStartTime = response.semesterData
        .filter((x) => x.semester == semInput)[0]
        .timetable.map((y) => ({
          lessonType: y.lessonType,
          day: y.day,
          classNo: y.classNo,
          startTime: y.startTime,
          endTime: y.endTime,
          venue: y.venue,
        }))
        .sort(
          (z, k) =>
            k.lessonType.localeCompare(z.lessonType) ||
            sorterByDay[z.day.toLowerCase()] -
              sorterByDay[k.day.toLowerCase()] ||
            z.startTime - k.startTime ||
            z.classNo - k.classNo,
        );
      setTut(classNoStartTime);
    } catch (err) {
      setTut(null);
      console.log(err);
      console.log(
        "Invalid NUS subject, academic year, semester or a combination of any of these",
      );
    }
  }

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
      // if year not selected
      if (formDataObj.year == "Select Year") {
        alert("Academic year cannot be empty");
        return;
      }
      // if user tried to send request with modified year outside of what was specified
      if (formDataObj.year != "2024-2025" && formDataObj.year !== "2023-2024") {
        alert("Invalid academic year");
        return;
      }
      // if semester not selected
      if (formDataObj.semester == "Select Semester") {
        alert("Semester cannot be empty");
        return;
      }
      // if user tries to send request with modified semester outside what was specified
      if (
        formDataObj.semester != 1 &&
        formDataObj.semester != 2 &&
        formDataObj.semester != 3 &&
        formDataObj.semester != 4
      ) {
        alert("Invalid semester");
        return;
      }
      // if class not selected
      if (formDataObj.tut == "Select class") {
        alert("Class field cannot be empty");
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
        <br></br>
        <div style={{ fontFamily: "Times New Roman" }}>
          <h3>
            <b>Create Group</b>
          </h3>
        </div>
        <br></br>

        <Form onSubmit={handleSubmit} className="needs-validation">
          <Form.Group className="mb-3" controlId="formBasicGroupName">
            <Form.Label>
              <b>Group Name</b>
            </Form.Label>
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
            <Form.Label>
              <b>Subject</b>
            </Form.Label>
            <Form.Control
              type="text"
              name="subject"
              placeholder="MA1521"
              onChange={handleSubjectInput}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicYear">
            <Form.Label>
              <b>Academic Year</b>
            </Form.Label>
            <Form.Select
              aria-label="Default select example"
              name="year"
              onChange={handleYearInput}
            >
              <option value="2024-2025">2024-2025</option>
            </Form.Select>
            <Form.Text className="text-muted">
              {/* 2024-2025 tutorial data will be available from 9th July 2024. */}
            </Form.Text>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicSem">
            <Form.Label>
              <b>Semester</b>
            </Form.Label>
            <Form.Select
              aria-label="Default select example"
              name="semester"
              onChange={handleSemesterInput}
            >
              <option value="Select Semester">Select Semester</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3" controlId="forormBasicTut">
            <Form.Label>
              <b>Tutorial/Lab/Lecture</b>
            </Form.Label>
            <Form.Select aria-label="Default select example" name="tut">
              <option value="Select class">Select class</option>
              <option value="Tut: N/A">N/A</option>
              {tut &&
                tut.map((x) => (
                  <option
                    key={
                      x.lessonType +
                      " " +
                      x.day +
                      " " +
                      x.classNo +
                      " " +
                      x.startTime
                    }
                    value={
                      x.day +
                      " " +
                      x.startTime +
                      " " +
                      "-" +
                      " " +
                      x.endTime +
                      " | " +
                      "Venue " +
                      x.venue +
                      " | " +
                      x.lessonType +
                      " " +
                      x.classNo
                    }
                  >
                    {x.lessonType} {x.day} {x.classNo} {x.startTime}
                  </option>
                ))}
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
