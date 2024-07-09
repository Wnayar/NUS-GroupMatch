import React from "react";
import { useAuth } from "../../wrapper/AuthProvider";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";

const Navigationbar = () => {
  const auth = useAuth();
  return (
    <Navbar
      expand="lg"
      className="bg-body-tertiary"
      data-bs-theme="dark"
      fixed="top"
    >
      <Container>
        <Navbar.Brand as={Link} to={"/dashboard"}>
          <img
            src="/logo.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="React Bootstrap logo"
            // border-radius= "50%"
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
            <Nav.Link as={Link} to={"/dashboard"}>
              My Groups
            </Nav.Link>
            <Nav.Link as={Link} to={"/joingroup"}>
              Join Group
            </Nav.Link>
            <Nav.Link as={Link} to={"/creategroup"}>
              Create Group
            </Nav.Link>
            {auth.username === import.meta.env.VITE_ADMIN_USER && (
              <Nav.Link as={Link} to={"/admin"}>
                Admin
              </Nav.Link>
            )}
          </Nav>
          <NavDropdown
            title={
              <img
                src="/person-fill.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            }
            id="basic-nav-dropdown"
          >
            <NavDropdown.Item as={Link} to={`/user/${auth.username}`}>
              Profile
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
