import React from "react";
import Navigationbar from "../general/navigationbar";
import Footer from "../general/footer";
import Container from "react-bootstrap/Container";

const Admin = () => {
    return (
        <div>
        <Navigationbar />
        <Container><div>Admin:to do</div></Container>
        <Footer />
        </div>
    );
};

export default Admin;