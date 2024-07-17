import { useEffect } from "react";
import { useState } from "react";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import protectedFetch from "../protectedFetch";
import UserModal from "../userProfile/userModal.jsx";

const Dashboard = () => {
  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");

  function handleShow(e) {
    const username = e.currentTarget.id;
    setUsername(username);
    setShow(true);
  }

  const handleClose = () => setShow(false);

  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const leaveClickEvent = async (groupName, numberOfMembers) => {
    if (numberOfMembers === 1) {
      const response = await protectedFetch(
        `/deleteGroup/${groupName}`,
        navigate,
        {
          method: "DELETE",
        },
      );
      if (response.success === true) {
        setData(data.filter((group) => group.groupName !== groupName));
      }
    } else {
      const response = await protectedFetch(`/leaveGroup`, navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          groupName: groupName,
        }),
      });
      if (response.success === true) {
        setData(data.filter((group) => group.groupName !== groupName));
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonData = await protectedFetch("/showMyGroups", navigate);
        if (jsonData._id !== null) {
          setData(jsonData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <Navigationbar />
      <Container>
        <br></br>
        <br></br>
        <br></br>
        <div style={{ fontFamily: "Times New Roman" }} className="text-center">
          <h3>
            <b>My Groups</b>
          </h3>
        </div>
        <br></br>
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
              <ListGroup.Item variant="light" key={x._id}>
                <Row style={{ fontFamily: "Times New Roman" }}>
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
                          style={{
                            color: "#BF40BF",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {x.members.indexOf(y) + 1}.{" "}
                          <span
                            role="button"
                            onClick={handleShow}
                            id={y}
                            style={{
                              textDecoration: "none",
                              color: "#BF40BF",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            {y}
                          </span>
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
                      onClick={() =>
                        leaveClickEvent(x.groupName, x.members.length)
                      }
                      variant="danger"
                    >
                      Leave
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          <br></br>
        </ListGroup>
        <div className="text-center">
          <Link to="/joingroup">
            <button type="button" className="btn btn-success">
              Join Groups
            </button>
          </Link>
        </div>
      </Container>
      <Footer />
    </div>
  );
};

export default Dashboard;
