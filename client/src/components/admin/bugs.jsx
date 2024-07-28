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

const Bugs = () => {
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

  const dismissBugEvent = async (reportId) => {
    try {
      // delete report from database & update state of report list
      const responseDeleteReport = await protectedFetch(
        `/deleteBug/${reportId}`,
        navigate,
        {
          method: "DELETE",
        },
        "/dashboard",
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
        "/bugs",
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

          membersUsernames[i][0] = jsonData[i].userReporting;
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
        for (let i = 0; i < members.users2DArr.length; i++) {
          const user = members.users2DArr[i][0];
          if (user.displayName) {
            tempArr[i] = user.displayName;
          } else {
            tempArr[i] = user.username;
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
              className="NoOutStandingBugs"
              variant="light rounded shadow-sm"
              key="noGroups"
            >
              <div className="text-center">
                <h4>
                  {" "}
                  <b className="generalHeader">No Outstanding Bugs</b>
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
                            <span>Bug Reported by:</span>
                          </u>
                        </b>{" "}
                        <span
                          role="button"
                          onClick={handleShow}
                          id={x.userReporting}
                          className="members"
                        >
                          {displayNames[indexOfX]}
                        </span>
                      </div>
                    </h4>
                  </Row>
                  <br></br>

                  <Row>
                    <div style={{ fontFamily: "Times New Roman" }}>
                      <b>Description:</b> {x.feedback}
                    </div>
                  </Row>
                  <br></br>
                  <Row>
                    <Col xs={3} sm={5} md={7} lg={8}>
                      <div></div>
                    </Col>
                    <Col xs={4} sm={3} md={2} lg={2}></Col>
                    <Col xs={5} sm={4} md={3} lg={2}>
                      <Button
                        onClick={() => dismissBugEvent(x._id)}
                        className="IgnoreReportButton"
                      >
                        Dismiss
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

export default Bugs;
