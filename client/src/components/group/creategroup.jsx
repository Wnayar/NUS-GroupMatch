import React from "react";
import Container from "react-bootstrap/Container";
import Navigationbar from "../dashboard/navigationbar";
import Footer from "../dashboard/footer";

const CreateGroup = () => {
  return (
    <div>
      <Navigationbar />
      <Container>
        <div>To Do: Create Group.</div>
        <div>
          Notes: Backend connection to databse already built, can just use it.
        </div>
      </Container>
      <Footer />
    </div>
  );
};

export default CreateGroup;
