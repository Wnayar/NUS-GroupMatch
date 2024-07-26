import "./admin.css";
import Navigationbar from "../general/navigationbar";
import Container from "react-bootstrap/Container";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Reports from "./reports.jsx";
import Feedback from "./feedback.jsx";
import Bugs from "./bugs.jsx";
import AdminFooter from "../general/adminFooter.jsx";

const Admin = () => {
  const tab = "Admin";

  return (
    <div>
      <Navigationbar tab={tab} />
      <Container>
        <br></br>
        <h4 className="header">
          <b>Admin</b>
        </h4>
        <div className="header">
          <h5>See how students are doing and handle reports!</h5>
        </div>
        <br></br>

        <Tabs
          defaultActiveKey="userReports"
          id="uncontrolled-tab-example"
          className="mb-3"
        >

          <Tab eventKey="userReports" title="User Reports">
            <Reports />
          </Tab>
          <Tab eventKey="feedback" title="Feedback">
            <Feedback />
          </Tab>
          <Tab eventKey="bugs" title="Bugs">
            <Bugs />
          </Tab>
        </Tabs>
      </Container>
      <AdminFooter />
    </div>
  );
};

export default Admin;
