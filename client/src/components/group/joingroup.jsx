import React from "react";
import Container from "react-bootstrap/Container";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";

const JoinGroup = () => {
  return (
    <div>
      <Navigationbar />
      <Container>
        <div>To Do: Join Group.</div>
        <div>
          Notes: Backend connection to databse already built, can just use it.
        </div>
      </Container>
      <Footer />
    </div>
  );
};

export default JoinGroup;
