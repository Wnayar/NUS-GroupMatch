import "./joingroup.css";
import "../dashboard/dashboard.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import { Oval } from "react-loading-icons";
import UserModal from "../userProfile/userModal.jsx";
import Alert from "react-bootstrap/Alert";

const JoinGroup = () => {
  const tab = "Join Group";
  const [validated, setValidated] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertLoading, setAlertLoading] = useState(false);
  const [displayNames, setdisplayNames] = useState("");

  const [type, setType] = useState("Subject");
  const [data, setData] = useState(null);
  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  function handleShow(e) {
    const username = e.currentTarget.id;
    setUsername(username);
    setShow(true);
  }
  const handleClose = () => setShow(false);
  const joinClickEvent = async (groupName) => {
    try {
      setShowAlert(false);
      setAlertLoading(true);
      const response = await protectedFetch("/joinGroup", navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          groupName,
        }),
      });
      if (response.success === true) {
        setAlertLoading(false);

        navigate("/dashboard");
      } else if (response.wrongInput) {
        setAlertLoading(false);

        setShowAlert(response.wrongInput);
      } else {
        setAlertLoading(false);

        throw response;
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      setLoading(true);
      const form = e.currentTarget;

      if (form.checkValidity() === false) {
        e.stopPropagation();
        setValidated(true);
        setLoading(false);
        return;
      }

      setValidated(true);

      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData.entries());

      if (type === "Subject") {
        const response = await protectedFetch(
          `/showGroupsBySubject/${formDataObj.searchInput}`,
          navigate,
        );
        if (!response.message) {
          // Get usernames from group data
          const membersUsernames = [];
          for (let i = 0; i < response.length; i++) {
            membersUsernames[i] = [];
            for (let j = 0; j < response[i].members.length; j++) {
              membersUsernames[i][j] = response[i].members[j];
            }
          }
          // fetch user data from server
          const members = await protectedFetch("/group/findMembers", navigate, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(membersUsernames),
          });

          // create array of display names
          let tempArr = [];
          for (let i = 0; i < response.length; i++) {
            tempArr[i] = [];
            for (let j = 0; j < response[i].members.length; j++) {
              const username = response[i].members[j];
              let user;

              // Search operation so that names match
              for (let z = 0; z < members.users2DArr[i].length; z++) {
                if (username === members.users2DArr[i][z].username) {
                  user = members.users2DArr[i][z];
                  if (user.displayName) {
                    tempArr[i][j] = user.displayName;
                  } else {
                    tempArr[i][j] = user.username;
                  }
                }
              }
            }
          }
          setdisplayNames(tempArr);

          setData(response);
        } else if (response.message) {
          setData(null);
        } else {
          throw response;
        }
        setLoading(false);
        return;
      }
      if (type === "Group Name") {
        const response = await protectedFetch(
          `/showGroup/${formDataObj.searchInput}`,
          navigate,
        );
        if (!response.message) {
          // Get usernames from group data
          const membersUsernames = [];
          for (let i = 0; i < response.length; i++) {
            membersUsernames[i] = [];
            for (let j = 0; j < response[i].members.length; j++) {
              membersUsernames[i][j] = response[i].members[j];
            }
          }
          // fetch user data from server
          const members = await protectedFetch("/group/findMembers", navigate, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(membersUsernames),
          });

          // create array of display names
          let tempArr = [];
          for (let i = 0; i < response.length; i++) {
            tempArr[i] = [];
            for (let j = 0; j < response[i].members.length; j++) {
              const username = response[i].members[j];
              let user;

              // Search operation so that names match
              for (let z = 0; z < members.users2DArr[i].length; z++) {
                if (username === members.users2DArr[i][z].username) {
                  user = members.users2DArr[i][z];
                  if (user.displayName) {
                    tempArr[i][j] = user.displayName;
                  } else {
                    tempArr[i][j] = user.username;
                  }
                }
              }
            }
          }
          setdisplayNames(tempArr);

          setData(response);
        } else if (response.message) {
          setData(null);
        } else {
          throw response;
        }
        setLoading(false);
        return;
      }

      // if user attempts to alter shown settings in crhome elements developer tab
      if (type !== "Subject" && type !== "Group Name") {
        alert("Please select a valid search criteria");
        setLoading(false);
        return;
      }
    } catch (err) {
      console.error(err.message);
      setLoading(false);
    }
  }

  return (
    <div>
      <Navigationbar tab={tab} />
      <Container>
        {alertLoading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {showAlert && (
          <Alert variant="warning">
            <Alert.Heading>Joining group was unsuccessful</Alert.Heading>
            <p>{showAlert}</p>
          </Alert>
        )}
        <br></br>
        <h4 className="generalHeader">
          <b>Join Group</b>
        </h4>
        <div className="generalHeader">
          <h5>Search and join your desired groups!</h5>
        </div>
        <br></br>
        {show && (
          <UserModal
            username={username}
            show={show}
            handleClose={handleClose}
          />
        )}
        <Form onSubmit={handleSubmit} noValidate validated={validated}>
          <Row className="align-items-center">
            <Col lg={3}></Col>
            <Col xs={4} lg={2}>
              <Form.Group as={Col} controlId="searchCriteria">
                <Form.Select
                  value={type}
                  onChange={(e) => setType(e.currentTarget.value)}
                  autoFocus
                >
                  <option value="Subject">Subject Code</option>
                  <option value="Group Name">Group Name</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col xs={5} lg={3}>
              <Form.Group
                as={Col}
                controlId="searchInput"
                className="position-relative"
              >
                <Form.Control
                  type="text"
                  name="searchInput"
                  placeholder="Search"
                  required
                />{" "}
                <Form.Control.Feedback type="invalid" tooltip>
                  Please provide a search value
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col xs={1}>
              <Button type="submit" variant="success">
                Search
              </Button>
            </Col>
            <Col lg={3}></Col>
          </Row>
        </Form>
        <br></br>
        <br></br>
        {loading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {!data && !loading && validated && (
          <div className="text-center">
            <ListGroup>
              {" "}
              <ListGroup.Item
                className="NoGroupsFound"
                variant="light rounded shadow-sm"
                key="noGroups"
              >
                {" "}
                <div className="text-center">
                  {" "}
                  <h4 className="generalHeader">
                    <b>No Groups Found</b>
                  </h4>{" "}
                </div>
              </ListGroup.Item>
            </ListGroup>
            <br></br>

            <Link to="/creategroup">
              <Button type="button" className="CreateAGroupButton">
                Create A Group
              </Button>
            </Link>
          </div>
        )}
        <ListGroup>
          {data &&
            data.map((x, indexOfX) => (
              <div key={x._id}>
                <ListGroup.Item
                  className="itemList"
                  variant="light rounded shadow-sm"
                  key={x._id}
                >
                  <Row className="generalTheme">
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
                        {x.members.map((y, indexOfY) => (
                          <div key={y} className="generalTheme">
                            {indexOfY + 1}.{" "}
                            <span
                              role="button"
                              onClick={handleShow}
                              id={y}
                              className="members"
                            >
                              {displayNames[indexOfX][indexOfY]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Row>
                  </h5>
                  <Row>
                    <Col xs={9} lg={10}>
                      <div></div>
                    </Col>
                    <Col xs={1} lg={2}>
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
