import "./dashboard.css";
import { useEffect, useState } from "react";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import protectedFetch from "../protectedFetch";
import { Oval } from "react-loading-icons";
import UserModal from "../userProfile/userModal.jsx";
import Popover from "react-bootstrap/Popover";


const Dashboard = () => {
  const tab = "My Groups";

  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");
  const [displayNames, setdisplayNames] = useState("");
  function handleShow(e) {
    const username = e.currentTarget.id;
    setUsername(username);
    setShow(true);
  }

  const handleClose = () => setShow(false);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const leaveClickEvent = async (groupName, numberOfMembers) => {
    try {
      if (numberOfMembers === 1) {
        const response = await protectedFetch(
          `/deleteGroup/${groupName}`,
          navigate,
          {
            method: "DELETE",
          },
        );
        const dataArray = data.filter((group) => group.groupName !== groupName);
        if (response.success === true && dataArray.length === 0) {
          setData(null);
        } else if (response.success === true) {
          setData(data.filter((group) => group.groupName !== groupName));
        } else {
          throw response;
        }
      } else {
        const response = await protectedFetch("/leaveGroup", navigate, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            groupName,
          }),
        });
        const dataArray = data.filter((group) => group.groupName !== groupName);
        if (response.success === true && dataArray.length === 0) {
          setData(null);
        } else if (response.success === true) {
          setData(data.filter((group) => group.groupName !== groupName));
        } else {
          throw response;
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonData = await protectedFetch("/showMyGroups", navigate);
        if (
          jsonData._id !== null &&
          JSON.stringify(jsonData) !== JSON.stringify(data)
        ) {
          // Get usernames from group data
          const membersUsernames = [];
          for (let i = 0; i < jsonData.length; i++) {
            membersUsernames[i] = [];
            for (let j = 0; j < jsonData[i].members.length; j++) {
              membersUsernames[i][j] = jsonData[i].members[j];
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
          for (let i = 0; i < jsonData.length; i++) {
            tempArr[i] = [];
            for (let j = 0; j < jsonData[i].members.length; j++) {
              const username = jsonData[i].members[j];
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

          setData(jsonData);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [data]);

  return (
    <div className="wrapper">
      <Navigationbar tab={tab} />
      <Container>
        <br></br>
        <h4 className="generalHeader">
          <b>My Groups</b>
        </h4>
        <div className="generalHeader">
          <h5>View your groups and contact your groupmates!</h5>
        </div>
        <br></br>
        {loading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {!data && !loading && (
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
                  <b>You are not in a Group</b>
                </h4>{" "}
              </div>
            </ListGroup.Item>
            <br></br>
          </ListGroup>
        )}
        {show && (
          <UserModal
            username={username}
            show={show}
            handleClose={handleClose}
          />
        )}{" "}
        <br></br>
        <ListGroup>
          {data &&
            data.map((x, indexOfX) => (
              <div key={x._id}>
                <ListGroup.Item
                  className="itemList"
                  variant="light rounded shadow-sm"
                >
                  <Row
                    style={{ color: "#34568B", fontFamily: "Times New Roman" }}
                    className="generalTheme"
                  >
                    <u>
                      <h4>
                        <b>
                          {x.subject}
                          {" - " + x.groupName}{" "}
                        </b>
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
                          <div
                            key={y}
                            // style={{
                            //   color: "#34568B",
                            //   fontFamily: "Times New Roman",
                            // }}
                            className="generalTheme"
                          >
                            {indexOfY + 1}.{" "}
                            <span
                              role="button"
                              onClick={handleShow}
                              id={y}
                              // style={{
                              //   color: "#008080",
                              //   fontFamily: "Times New Roman",
                              // }}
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
                        onClick={() =>
                          leaveClickEvent(x.groupName, x.members.length)
                        }
                        className="leaveButton"
                        // style={
                        //   { backgroundColor: "#FF1493",
                        //     borderColor: "#FF1493" }}
                        // variant="danger"
                      >
                        Leave
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>{" "}
                <br></br>
              </div>
            ))}
        </ListGroup>
        <div className="text-center">
          <Link to="/joingroup">
            <Button type="button" className="JoinAGroupRedirectButton">
              Join Groups
            </Button>
          </Link>{" "}
          &nbsp;&nbsp;&nbsp;&nbsp;
          <Link to="/creategroup">
            <Button type="button" className="CreateAGroupRedirectButton">
              Create A Group
            </Button>
          </Link>
        </div>
      </Container>
      <div id="footers">
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
