import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Button from "react-bootstrap/Button";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import "./css/userProfile.css";
import Navigationbar from "../general/navigationbar";
import ProfileUpdateForm from "./userUpdateForm";
import Popover from "react-bootstrap/Popover";
import ProfileIcon from "./profileIcon";
import Footer from "../general/footer";
import { Oval } from "react-loading-icons";


const profileIconArr = [
  "astronaut.png",
  "businessman.png",
  "manager.png",
  "captain.png",
  "chef.png",
  "detective.png",
  "diver.png",
  "doctor.png",
  "doctor-m.png",
  "engineer.png",
  "gentleman.png",
  "nurse.png",
  "scientist.png",
  "journalist.png",
  "teacher.png",
  "writer.png",
];

const UserProfile = () => {
  const [user, setUser] = useState({
    profileIcon: "",
    displayName: "",
    username: "",
    bio: "",
    telegramHandle: "",
    year: "",
    course: "",
    email: "",
  });
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [enlarge, setEnlarge] = useState("");
  const [test, setTest] = useState("");
  const [loading, setLoading] = useState(true);
  let tempProfileIconArr = profileIconArr.filter(
    (iconName) => iconName !== user.profileIcon,
  );

  let largerArr = [];
  let pos = 0;



  for (let i = 0; i < tempProfileIconArr.length - 4; i += 5) {
    largerArr[pos] = tempProfileIconArr.slice(i, i + 5);
    pos++;
  }

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  async function fetchData() {
    const res = await protectedFetch("/user/profile", navigate);

    if (res.message) {
      alert(res.message);
    } else if (res.errorMessage) {
      throw new Error(res.errorMessage);
    } else if (!user.username) {
      const userFromServer = res.user;
      setUser({
        profileIcon: userFromServer.profileIcon,
        displayName: userFromServer.displayName,
        username: userFromServer.username,
        bio: userFromServer.bio,
        telegramHandle: userFromServer.telegramHandle,
        year: userFromServer.year,
        course: userFromServer.course,
        email: userFromServer.email,
      });
      setLoading(false);
      setTest(largerArr.map(subArr => {
        return (
          <Row
            draggable="false"
            className="mb-3"
            key={subArr[0]}
          >
            {subArr.map((iconName) => {
              return (
                <ProfileIcon
                  key={iconName}
                  icon={iconName}
                  user={user}
                  setUser={setUser}
                />
              
              );
            })}
          </Row>
        );
      }))
    }
  }

  useEffect(() => {
    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, [navigate, user]);

  return (
    <div>
      <Navigationbar />
              {loading && (
          <div className="text-center">
            <Oval stroke="	#2F4F4F" />
          </div>
        )}
        {!loading &&  <div>
      <Container draggable="false">
        {show && (
          <ProfileUpdateForm
            user={user}
            setUser={setUser}
            handleClose={handleClose}
            show={show}
          />
        )}
        <Row className="justify-content-center mt-5">
          <Col lg="6" md="8" sm="10" xs="10" className="bg-white rounded pt-5">
            <Row className="justify-content-center">
              <Col lg="3" md="3" sm="3" xs="3" draggable="false">
                <div>
                  <OverlayTrigger
                    rootClose
                    trigger="click"
                    overlay={
                    
                      <Popover id="popover"  >
                        <Popover.Body>
                          <Container draggable="false" >
                            {/* {largerArr.map((subArr) => {
                              return (
                                <Row
                                  draggable="false"
                                  className="mb-3"
                                  key={subArr[0]}
                                >
                                  {subArr.map((iconName) => {
                                    return (
                                      <ProfileIcon
                                        key={iconName}
                                        icon={iconName}
                                        user={user}
                                        setUser={setUser}
                                      />
                                    
                                    );
                                  })}
                                </Row>
                              );
                            })} */}
                            {test}
                          </Container>
                        </Popover.Body>
                      </Popover>
                    }
                    placement="bottom"
                  >
                    <Image
                      id="profileIcon"
                      title="Change Profile Icon"
                      role="button"
                      style={{ transform: enlarge }}
                      onMouseOver={(e) => {
                        setEnlarge("Scale(1.2)");
                      }}
                      onMouseOut={(e) => {
                        setEnlarge("");
                      }}
                      src={`/ProfileIcons/${user.profileIcon}`}
                      fluid
                    />
                  </OverlayTrigger>
                </div>
              </Col>
            </Row>
            <Row>
              <Col
                title={user.displayName || user.username}
                className="fs-2 fw-semibold d-flex justify-content-center overflow-hidden"
              >
                {user.displayName || user.username}
              </Col>
            </Row>
            <Row>
              <Col className="d-flex justify-content-center">
                <div className="text-muted"> @{user.username}</div>
              </Col>
            </Row>
            <Row className="mt-1">
              <Col className="d-flex justify-content-center">
                <CourseAndYear course={user.course} year={user.year} />
              </Col>
            </Row>
            <Row className="mt-4">
              <Col className="fw-medium d-flex justify-content-center">
                Contact
              </Col>
            </Row>
            <Row className="mt-2">
              <Col className="d-flex justify-content-center">
                <img
                  draggable="false"
                  src="/envelope-fill.svg"
                  alt="Bootstrap"
                  width="25"
                  height="25"
                  className="me-2 mb-1"
                />
                {user.email}
              </Col>
            </Row>
            <Row className="mt-2">
              <Col className="d-flex justify-content-center">
                <img
                  draggable="false"
                  src="/telegram.svg"
                  alt="Bootstrap"
                  width="25"
                  height="25"
                  className="me-2 mb-1"
                />
                {(user.telegramHandle && "@" + user.telegramHandle) || (
                  <em> -Not Specified-</em>
                )}
              </Col>
            </Row>
            <Row className="mt-4">
              <Col className="fw-medium d-flex justify-content-center">
                About
              </Col>
            </Row>
            <Row className="mt-3">
              <Col className="d-flex justify-content-center">
                {user.bio || <em>Introduce Yourself Here!</em>}
              </Col>
            </Row>
            <Row className="mt-5">
              <Col className="d-flex justify-content-center pb-4">
                <Button onClick={handleShow} variant="outline-secondary">
                  Edit Profile
                </Button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>  <Footer /></div>}
      {/* <div>
        <Footer />
      </div> */}
    </div>
  );
};

const CourseAndYear = (props) => {
  const course = props.course;
  const year = parseInt(props.year);

  if (course && year !== 0) {
    return (
      <div title={course} className="text-muted" id="courseText">
        <span>{course} </span>
        <span> &#8226;</span>
        <em> Year </em> {year}
      </div>
    );
  } else if (course || year !== 0) {
    if (course) {
      return (
        <div title={course} className="text-muted">
          {course}
        </div>
      );
    } else {
      return (
        <div className="text-muted">
          <em> Year </em> {year}
        </div>
      );
    }
  } else {
    return;
  }
};

export default UserProfile;
