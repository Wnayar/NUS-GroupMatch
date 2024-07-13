import { useState } from "react";
import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import { Link } from "react-router-dom";

const JoinGroup = () => {
  const [type, setType] = useState("Select search criteria");
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  const joinClickEvent = async (groupName) => {
    try {
      const response = await protectedFetch(`/joinGroup`, navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          groupName: groupName,
        }),
      });
      if (response.success === true) {
        navigate("/dashboard");
      } else if (response.wrongInput) {
        alert(response.wrongInput);
      } else {
        throw response;
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData.entries());
      // console.log(JSON.stringify(formDataObj));

      // if no type set for search criteria
      if (type === "Select search criteria") {
        alert("Please select a search criteria");
        return;
      }

      // if no searchInput
      if (!formDataObj.searchInput) {
        alert("Please fill in the search field");
        return;
      }

      // if user attempts to alter shown settings in crhome elements developer tab
      if (type !== "Subject" && type !== "Group Name") {
        alert("Please select a valid search criteria");
        return;
      }

      // if searchInput has a space in it
      if (formDataObj.searchInput.indexOf(" ") >= 0) {
        alert("Please remove any blank spaces from search input");
        return;
      }

      if (type === "Subject") {
        let response = await protectedFetch(
          `/showGroupsBySubject/${formDataObj.searchInput}`,
          navigate,
        );
        if (!response.message) {
          setData(response);
        } else if (response.message) {
          alert(response.message);
          setData(null);
        } else {
          throw response;
        }
        return;
      }
      if (type === "Group Name") {
        let response = await protectedFetch(
          `/showGroup/${formDataObj.searchInput}`,
          navigate,
        );
        if (!response.message) {
          setData(response);
        } else if (response.message) {
          alert(response.message);
          setData(null);
        } else {
          throw response;
        }
        return;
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
        <div style={{ fontFamily: "Times New Roman" }}>
          <h3>
            <b>Join Group</b>
          </h3>
        </div>
        <br></br>
        <Form onSubmit={handleSubmit}>
          <Row className="align-items-center">
            <Col xs="auto" className="my-1">
              <Form.Group as={Col} controlId="searchCriteria">
                <Form.Select
                  value={type}
                  onChange={(e) => setType(e.currentTarget.value)}
                >
                  <option value="Select search criteria">
                    Select search criteria
                  </option>
                  <option value="Subject">Subject</option>
                  <option value="Group Name">Group Name</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col xs="auto" className="my-1">
              <Form.Group as={Col} controlId="searchInput">
                <Form.Control
                  type="text"
                  name="searchInput"
                  placeholder="Search"
                />
              </Form.Group>
            </Col>
            <Col xs="auto" className="my-1">
              <Button type="submit" variant="success">
                Search
              </Button>
            </Col>
          </Row>
        </Form>
        <br></br>
        <ListGroup>
          {data &&
            data.map((x) => (
              <div key={x._id}>
                <ListGroup.Item variant="light" key={x._id}>
                  <Row
                    style={{ color: "#008080", fontFamily: "Times New Roman" }}
                  >
                    <u>
                      <h4>
                        <b>
                          {x.subject}
                          {" - " + x.groupName}
                        </b>{" "}
                      </h4>{" "}
                    </u>
                  </Row>
                  <h5>
                    <Row>
                      <div style={{ fontFamily: "Times New Roman" }}>
                        {x.year} Semester {x.sem}
                      </div>
                    </Row>
                    <Row>
                      <div style={{ fontFamily: "Times New Roman" }}>
                        {x.tutDayTime}
                      </div>
                    </Row>
                    <br></br>

                    <Row>
                      <div>
                        {x.members.map((y) => (
                          <div
                            key={y}
                            style={{
                              color: "#008080",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            {x.members.indexOf(y) + 1}.{" "}
                            <Link
                              to={`/view/${y}`}
                              style={{
                                textDecoration: "none",
                                color: "#008080",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {y}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </Row>
                  </h5>
                  <Row>
                    <Col sm={10}>
                      <div></div>
                    </Col>
                    <Col sm={2}>
                      <Button
                        onClick={() => joinClickEvent(x.groupName)}
                        variant="success"
                      >
                        Join
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>{" "}
                <br></br>{" "}
              </div>
            ))}
          <br></br>
        </ListGroup>
      </Container>
      <Footer />
    </div>
  );
};

export default JoinGroup;
