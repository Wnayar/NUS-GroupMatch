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
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/dashboard">
          <img
            src="logo.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="React Bootstrap logo"
          />
        </Navbar.Brand>
        <Navbar.Brand href="/dashboard">NUS GroupMatch</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/dashboard">My Groups</Nav.Link>
            <Nav.Link href="/joingroup">Join Group</Nav.Link>
            <Nav.Link href="/creategroup">Create Group</Nav.Link>
          </Nav>
          <NavDropdown
            title={<img
              src="../person-fill.svg"
              alt="Bootstrap"
              width="32"
              height="32"
            />}
            id="basic-nav-dropdown"
          >
            <NavDropdown.Item as={Link} to={`/${auth.username}`}>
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
