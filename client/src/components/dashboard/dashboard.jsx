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

const Dashboard = () => {
  const tab = "My Groups";

  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");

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
    <div>
      <Navigationbar tab={tab} />
      <Container>
        <br></br>
        <h4 className="header">
          <b>My Groups</b>
        </h4>
        <div className="header">
          <h5>View your groups and contact your groupmates!</h5>
        </div>
        {/* <div style={{ fontFamily: "Times New Roman" }} className="text-center">
          <h3>
            <b>My Groups</b>
          </h3>
        </div> */}
        <br></br>
        {loading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {!data && !loading && (
          <ListGroup>
            {" "}
            <ListGroup.Item className="NoGroupsFound" key="noGroups">
              {" "}
              <div className="text-center">
                {" "}
                <h5>You are not in a Group</h5>{" "}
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
        )}
        <ListGroup>
          {data &&
            data.map((x) => (
              <div key={x._id}>
                <ListGroup.Item variant="light">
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
                        {x.members.map((y) => (
                          <div
                            key={y}
                            // style={{
                            //   color: "#34568B",
                            //   fontFamily: "Times New Roman",
                            // }}
                            className="generalTheme"
                          >
                            {x.members.indexOf(y) + 1}.{" "}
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
                              {y}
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
          <br></br>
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
      <Footer />
    </div>
  );
};

export default Dashboard;
