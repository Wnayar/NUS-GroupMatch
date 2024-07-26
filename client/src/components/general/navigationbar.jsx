import { useAuth } from "../../wrapper/AuthProvider";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import protectedFetch from "../protectedFetch";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Navigationbar = (props) => {
  const tab = props.tab;

  const auth = useAuth();
  const [data, setData] = useState(false);
  const [profileName, setProfileName] = useState("");

  const unselectedTabDesign = { color: "" };
  const [colorMyGroups, setColorMyGroups] = useState(unselectedTabDesign);
  const [colorJoinGroup, setColorJoinGroup] = useState(unselectedTabDesign);
  const [colorCreateGroup, setColorCreateGroup] = useState(unselectedTabDesign);
  const [colorAdmin, setColorAdmin] = useState(unselectedTabDesign);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // show current tab on navigation bar
        const selectedTabDesign = { color: "#E8E8E8" };
        switch (tab) {
          case "My Groups":
            setColorMyGroups(selectedTabDesign);
            break;
          case "Join Group":
            setColorJoinGroup(selectedTabDesign);
            break;
          case "Create Group":
            setColorCreateGroup(selectedTabDesign);
            break;
          case "Admin":
            setColorAdmin(selectedTabDesign);
            break;
        }

        // admin route is a placeholder to access middleware it returns before accessing the router
        const jsonData = await protectedFetch("/admin", navigate);
        if (jsonData.admin) {
          setData(true);
        }
        setProfileName(jsonData.username);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [data, profileName]);

  return (
    <Navbar
      expand="lg"
      className="bg-body-tertiary"
      data-bs-theme="dark"
      sticky="top"
    >
      <Container>
        <Navbar.Brand as={Link} to={"/dashboard"}>
          <img
            draggable="false"
            src="/logo.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="React Bootstrap logo"
          />
        </Navbar.Brand>
        <Navbar.Brand as={Link} to={"/dashboard"}>
          NUS GroupMatch
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse
          id="basic-navbar-nav"
          style={{
            textDecoration: "none",
            color: "#FFFFFF",
            fontFamily: "Tahoma  ",
          }}
        >
          <Nav className="me-auto">
            <Nav.Link as={Link} to={"/dashboard"} style={colorMyGroups}>
              My Groups
            </Nav.Link>
            <Nav.Link as={Link} to={"/joingroup"} style={colorJoinGroup}>
              Join Group
            </Nav.Link>
            <Nav.Link as={Link} to={"/creategroup"} style={colorCreateGroup}>
              Create Group
            </Nav.Link>

            {data && (
              <Nav.Link as={Link} to={"/admin"} style={colorAdmin}>
                Admin
              </Nav.Link>
            )}
          </Nav>
          <NavDropdown
            title={
              <img
                draggable="false"
                src="/person-fill.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            }
            id="basic-nav-dropdown"
          >
            <NavDropdown.Item as={Link} to={"/user/profile"}>
              Profile ({profileName})
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item as={Link} to={"/user/changepassword"}>
              Change Password
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={auth.logOut}>Log out</NavDropdown.Item>
          </NavDropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigationbar;
