import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
// import { useAuth } from "../wrapper/AuthProvider";
import Navigationbar from './navigationbar';
import Footer from './footer';
import { Link } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';



const Dashboard = () => {
  const [data, setData] = useState(null);

  const leaveClickEvent = async (groupName, numberOfMembers) => {
    if (numberOfMembers === 1) {
      const response = await fetch(`http://localhost:5050/deleteGroup/${groupName}`, {
        method: 'DELETE',
      })
      if (response.ok){
        setData(data.filter((group) => group.groupName !== groupName))
      }
    } else {
      const response = await fetch(`http://localhost:5050/leaveGroup`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({member: localStorage.userEmail, groupName: groupName}),
      })
      if (response.ok){
        setData(data.filter((group) => group.groupName !== groupName))
      }
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:5050/showMyGroups/${localStorage.userEmail}`);
        const jsonData = await response.json();
        if (jsonData._id !== null){
          setData(jsonData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData(); 
  }, []);

  return (
    <div>
          <Navigationbar/>
          <Container >
            <ListGroup>
              {data && data.map(x =>
                <ListGroup.Item  variant="light" key={x._id}>
                  <Row><u><h4>{x.subject}</h4></u></Row>
                  <Row><h4>{x.groupName}</h4></Row>
                  <Row>
                    <div>{x.members.map(y => <div key ={y}>{x.members.indexOf(y) + 1}. {y}</div>)}</div>
                  </Row>
                  <Row>
                  <Col sm={10}><div></div></Col>
                  <Col sm={2}>
                    <Button onClick={() => leaveClickEvent(x.groupName, x.members.length)} variant="danger">Leave</Button>
                  </Col>
                  </Row>
                </ListGroup.Item>  
              )
            }
            <br></br>
            </ListGroup>
            <div className="text-center">
              <Link to="/joingroup">
                <button type="button" className="btn btn-success">Join Groups</button>
              </Link>
            </div>
          </Container>
          <Footer/>
    </div>
  );
};

export default Dashboard;
