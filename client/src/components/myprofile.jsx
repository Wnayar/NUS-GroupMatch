import React from 'react';
import Container from 'react-bootstrap/Container';
import Navigationbar from './navigationbar';
import Footer from './footer';

const MyProfile = () => {
  return (
    <div>
        <Navigationbar/>
        <Container>
            <div>To Do: My Profile.</div>
        </Container>
        <Footer/>
    </div>
  );
};

export default MyProfile;