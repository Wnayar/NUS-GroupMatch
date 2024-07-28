import "./admin.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import protectedFetch from "../protectedFetch";
import { Oval } from "react-loading-icons";
import UserModal from "../userProfile/userModal.jsx";

const Reports = () => {
  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");
  const [displayNames, setdisplayNames] = useState("");

  function handleShow(e) {
    const username = e.currentTarget.id;
    setUsername(username);
    setShow(true);
  }

  // Fetch data on close in the case of reporting from admin tab
  const handleClose = () => {
    setShow(false);
    fetchData();
  };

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
    } catch (error) {
      console.error(error);
    }
  };

  const fetchData = async () => {
    try {
      const jsonData = await protectedFetch(
        "/reports",
        navigate,
        {},
        "/dashboard",
      );
      if (
        jsonData._id !== null &&
        JSON.stringify(jsonData) !== JSON.stringify(data)
      ) {
        // Get usernames from group data
        const membersUsernames = [];
        for (let i = 0; i < jsonData.length; i++) {
          membersUsernames[i] = [];

          membersUsernames[i][0] = jsonData[i].userToBeReported;
          membersUsernames[i][1] = jsonData[i].userReporting;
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

          if (
            jsonData[i].userToBeReported === members.users2DArr[i][0].username
          ) {
            const reportedUser = members.users2DArr[i][0];
            const reportingUser = members.users2DArr[i][1];
            if (reportedUser.displayName) {
              tempArr[i][0] = reportedUser.displayName;
            } else {
              tempArr[i][0] = reportedUser.username;
            }

            if (reportingUser.displayName) {
              tempArr[i][1] = reportingUser.displayName;
            } else {
              tempArr[i][1] = reportingUser.username;
            }
          } else {
            const reportedUser = members.users2DArr[i][1];
            const reportingUser = members.users2DArr[i][0];

            if (reportedUser.displayName) {
              tempArr[i][0] = reportedUser.displayName;
            } else {
              tempArr[i][0] = reportedUser.username;
            }

            if (reportingUser.displayName) {
              tempArr[i][1] = reportingUser.displayName;
            } else {
              tempArr[i][1] = reportingUser.username;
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

  useEffect(() => {
    fetchData();
  }, [data]);

  return (
    <div>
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
            <ListGroup.Item
              className="NoOutStandingReports"
              variant="light rounded shadow-sm"
              key="noGroups"
            >
              <div className="text-center">
                <h4>
                  {" "}
                  <b className="generalHeader">No Outstanding Reports</b>
                </h4>
              </div>
            </ListGroup.Item>
          </ListGroup>
        )}
        {data &&
          data.map((x, indexOfX) => (
            <div key={x._id}>
              <ListGroup.Item
                className="itemList"
                variant="light rounded shadow-sm"
              >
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
                        <span
                          role="button"
                          onClick={handleShow}
                          id={x.userToBeReported}
                          className="members"
                        >
                          {displayNames[indexOfX][0]}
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
                    >
                      <b>Reported By: </b>

                      <span
                        role="button"
                        onClick={handleShow}
                        id={x.userReporting}
                        className="members"
                      >
                        {displayNames[indexOfX][1]}
                      </span>
                    </div>
                  </Row>
                  <Row>
                    <Col xs={2} sm={4} md={6} lg={8}>
                      <div></div>
                    </Col>
                    <Col xs={5} sm={4} md={3} lg={2}>
                      <Button
                        onClick={() => banUserEvent(x.userToBeReported, x._id)}
                        className="BanUserButton"
                      >
                        &nbsp;&nbsp;Ban User&nbsp;&nbsp;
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
    </div>
  );
};

export default Reports;
