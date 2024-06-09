import React from 'react';
import Container from 'react-bootstrap/Container';
import Navigationbar from './navigationbar';
import Footer from './footer';
import { useAuth } from "../wrapper/AuthProvider";

const JoinGroup = () => {
  return (
    <div>
        <Navigationbar/>
        <Container>
            <div>To Do: Join Group.</div>
            <div>Notes: Backend connection to databse already built, can just use it.</div>
        </Container>
        <Footer/>
    </div>
  );
};

export default JoinGroup;