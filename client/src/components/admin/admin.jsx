import "./admin.css";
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
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';


const Admin = () => {
  const tab = "Admin";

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
  const [loading, setLoading] = useState(true);

  // in the ban user event 1. post to db banned user  2. remove the banned user from all groups, so find all groups, if length is one delete else make user leave
  const banUserEvent = async (userToBeReported, reportId) => {
    try {
      // get email of user to be banned
      const responseUserEmail = await protectedFetch(
        `/view/${userToBeReported}`,
        navigate,
      );
      const userEmail = { email: responseUserEmail.user.email };

      // post email of banned users to database
      await protectedFetch("/banUser", navigate, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userEmail),
      });

      // delete all reports of reported user from database and update state of report list
      // delete report from database & update state of report list
      const responseDeleteAllLinkedReports = await protectedFetch(
        `/deleteAllLinkedReports/${reportId}`,
        navigate,
        {
          method: "DELETE",
        },
      );
      if (responseDeleteAllLinkedReports.success === true) {
        const dataArrayReduced = data.filter(
          (report) => report.userToBeReported !== userToBeReported,
        );
        if (dataArrayReduced.length === 0) {
          setData(null);
        } else {
          setData(
            data.filter(
              (report) => report.userToBeReported !== userToBeReported,
            ),
          );
        }
      }
      // if (data.length === 0) {
      //   setData(null);
      // }

      // remove banned user from all groups
      await protectedFetch(`/deleteUser/${userToBeReported}`, navigate, {
        method: "DELETE",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const ignoreReportEvent = async (reportId) => {
    try {
      // delete report from database & update state of report list
      const responseDeleteReport = await protectedFetch(
        `/deleteReport/${reportId}`,
        navigate,
        {
          method: "DELETE",
        },
      );
      if (responseDeleteReport.success === true) {
        const dataArray = data.filter((report) => report._id !== reportId);
        if (dataArray.length === 0) {
          setData(null);
        } else {
          setData(data.filter((report) => report._id !== reportId));
        }
      }
      // if (data.length === 0) {
      //   setData(null);
      // }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jsonData = await protectedFetch("/reports", navigate);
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
      <Navigationbar  tab={tab}/>
      <Container>
        <br></br>
        {/* <div style={{ fontFamily: "Times New Roman" }} className="text-center">
          <h3>
            <b>User Reports</b>
          </h3>
        </div> */}
                <h4 className="header"><b>Admin</b></h4>
                <div className="header"><h5>See how students are doing and handle reports!</h5></div>
        <br></br>

            <Tabs
      defaultActiveKey="overview"
      id="uncontrolled-tab-example"
      className="mb-3"
    >
      <Tab eventKey="overview" title="Overview">
        stats
      </Tab>
      <Tab eventKey="userReports" title="User Reports">
      <ListGroup>
      {loading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {show && (
          <UserModal
            username={username}
            show={show}
            handleClose={handleClose}
          />
        )}
      {!data && !loading && (
          <ListGroup>
          {" "}
          <ListGroup.Item className="NoOutStandingReports" key="noGroups">
            {" "}
            <div className="text-center">
              {" "}
              <h5>No Outstanding Reports</h5>{" "}
              

            </div>
          </ListGroup.Item>
        </ListGroup>
        )}
          {data &&
            data.map((x) => (
              <div key={x._id}>
                <ListGroup.Item variant="light">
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
                          {/* <Link
                            to={`/user/${x.userToBeReported}`}
                            style={{
                              textDecoration: "none",
                              color: "#D2042D",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            {x.userToBeReported}
                          </Link> */}
                          <span
                            role="button"
                            onClick={handleShow}
                            id={x.userToBeReported}
                            className="members"
                          >
                            {x.userToBeReported}
                          </span>
                        </div>
                      </h4>
                    </Row>
                    <br></br>

                    <Row>
                      <div style={{ fontFamily: "Times New Roman" }}>
                        <b>Reason:</b> {x.reason}
                      </div>
                    </Row>
   <br></br>
                    <Row>
                      <div
                        style={{
                          fontFamily: "Times New Roman",
                        }}
                      ><b>
                        Reported By:{" "}</b>
                        {/* <Link
                          to={`/user/${x.userReporting}`}
                          style={{
                            textDecoration: "none",
                            color: "#008080",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {x.userReporting}
                        </Link> */}
                        <span
                          role="button"
                          onClick={handleShow}
                          id={x.userReporting}
                          className="members"
                        >
                          {x.userReporting}
                        </span>
                      </div>
                    </Row>
                    <Row>
                      <Col xs={3} sm={5} md={7} lg={8}>
                        <div></div>
                      </Col>
                      <Col xs={4} sm={3} md={2} lg={2}>
                        <Button
                          onClick={() =>
                            banUserEvent(x.userToBeReported, x._id)
                          }
                          className="BanUserButton"
                        >
                          Ban User
                        </Button>
                      </Col>
                      <Col xs={5} sm={4} md={3} lg={2}>
                        <Button
                          onClick={() => ignoreReportEvent(x._id)}
                          className="IgnoreReportButton"
                        >
                          Ignore Report
                        </Button>
                      </Col>
                    </Row>
                  </h5>
                </ListGroup.Item>
                <br></br>
              </div>
            ))}
          <br></br>
        </ListGroup>
      </Tab>
      <Tab eventKey="feedback" title="Feedback">
        this will be from feedback modal general feedback catgeory 
      </Tab>
      <Tab eventKey="bugs" title="Bugs">
        this will 
      </Tab>
    </Tabs>

      </Container>
      <Footer />
    </div>
  );
};

export default Admin;
