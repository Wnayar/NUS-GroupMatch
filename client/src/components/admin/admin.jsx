import React from "react";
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

const Admin = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  // in the ban user event 1. post to db banned user  2. remove the banned user from all groups, so find all groups, if length is one delete else make user leave
  const banUserEvent = async (userToBeReported, reportId) => {
    try {
      // get email of user to be banned
      let responseUserEmail = await protectedFetch(
        `/user/${userToBeReported}`,
        navigate,
      );
      let userEmail = { email: responseUserEmail.user.email };

      // post email of banned users to database
      let responseBan = await protectedFetch("/banUser", navigate, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userEmail),
      });

      // delete report from database & update state of report list
      const responseDeleteReport = await protectedFetch(
        `/deleteReport/${reportId}`,
        navigate,
        {
          method: "DELETE",
        },
      );
      if (responseDeleteReport.success === true) {
        setData(data.filter((report) => report._id !== reportId));
      }

      // remove banned user from all groups
      const responseRemoveUser = await protectedFetch(
        `/deleteUser/${userToBeReported}`,
        navigate,
        {
          method: "DELETE",
        },
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonData = await protectedFetch("/reports", navigate);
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
            <b>User Reports</b>
          </h3>
        </div>
        <br></br>
        {!data && (
          <ListGroup>
            {" "}
            <ListGroup.Item variant="success" key="noReports">
              {" "}
              <div className="text-center">
                {" "}
                <h5>No Oustanding Reports</h5>{" "}
              </div>{" "}
            </ListGroup.Item>
          </ListGroup>
        )}
        <ListGroup>
          {data &&
            data.map((x) => (
              <ListGroup.Item variant="light" key={x._id}>
                <br></br>
                <h5>
                  <Row>
                    <h4>
                      <div
                        style={{
                          fontFamily: "Times New Roman",
                        }}
                      >
                        <b>
                          <u>
                            <span>User Reported:</span>
                          </u>
                        </b>{" "}
                        <Link
                          to={`/user/${x.userToBeReported}`}
                          style={{
                            textDecoration: "none",
                            color: "#BF40BF",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {x.userToBeReported}
                        </Link>
                      </div>
                    </h4>
                  </Row>
                  <br></br>

                  <Row>
                    <div style={{ fontFamily: "Times New Roman" }}>
                      <b>Reason:</b> {x.reason}
                    </div>
                  </Row>
                  <Row>
                    <Col sm={10}>
                      <div></div>
                    </Col>
                    <Col sm={2}>
                      <Button
                        onClick={() => banUserEvent(x.userToBeReported, x._id)}
                        variant="danger"
                      >
                        Ban User
                      </Button>
                    </Col>
                  </Row>
                  <Row>
                    <div
                      style={{
                        fontFamily: "Times New Roman",
                      }}
                    >
                      Reported By:{" "}
                      <Link
                        to={`/user/${x.userReporting}`}
                        style={{
                          textDecoration: "none",
                          color: "#BF40BF",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        {x.userReporting}
                      </Link>
                    </div>
                  </Row>
                </h5>
              </ListGroup.Item>
            ))}
          <br></br>
        </ListGroup>
      </Container>
      <Footer />
    </div>
  );
};

export default Admin;
