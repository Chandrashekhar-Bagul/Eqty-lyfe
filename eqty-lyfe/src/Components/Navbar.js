import React from 'react';
import { Navbar, Nav, Button, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './MyNavbar.css';

export default function MyNavbar() {
  return (
    <Navbar bg="light" expand="lg" className="py-3 fixed-top custom-navbar">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          <div style={{ width: '120px' }}>
            <img src="/images/logo.png" alt="Logo" className="img-fluid" />
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/leverage" className="nav-link">
              Leverage your EQTY
            </Nav.Link>
            <Nav.Link href="#why" >
              Why EQTY LYFE
            </Nav.Link>
            <Nav.Link as={NavLink} to="/TechSolution" className="nav-link">
              Tech Solutions
            </Nav.Link>
            <Nav.Link as={NavLink} to="/case" className="nav-link">
              Case Studies
            </Nav.Link>
            <Nav.Link href="#About Us" >
              About Us
            </Nav.Link>
          </Nav>

          <Button variant="success" className="ms-3 estimate-btn">
            GET AN ESTIMATE
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
