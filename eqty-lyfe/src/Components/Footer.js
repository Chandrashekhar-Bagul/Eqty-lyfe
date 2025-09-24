import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="footer bg-light py-4">
      <Container>
        <Row className="gy-4"> 
          {/* Logo + tagline */}
          <Col
            xs={12}
            md={3}
            className="d-flex flex-column align-items-center align-items-md-start text-center text-md-start"
          >
            <h4 className="footer-text fw-bold">
              Put your home equity to work.
            </h4>
            <div className="d-flex align-items-center mt-3">
              <img
                src="images/logo.png"
                alt="Company Logo"
                className="img-fluid"
                style={{ maxWidth: '200px' }}
              />
              <span
                className="ms-2"
                style={{ color: '#386641', fontWeight: 'bold' }}
              >
                
              </span>
            </div>
          </Col>

          {/* Column 1 */}
          <Col xs={6} md={2} className="text-center text-md-start">
            <h5 className="fw-bold">Looking to sell?</h5>
            <Nav className="flex-column">
              <Nav.Link href="#">Whole Home</Nav.Link>
              <Nav.Link href="#">Property-to-property swap</Nav.Link>
              <Nav.Link href="#">How it works</Nav.Link>
            </Nav>
          </Col>

          {/* Column 2 */}
          <Col xs={6} md={2} className="text-center text-md-start">
            <h5 className="fw-bold">Why Swiftly?</h5>
            <Nav className="flex-column">
              <Nav.Link href="#">Our story</Nav.Link>
              <Nav.Link href="#">Open Quotes</Nav.Link>
              <Nav.Link href="#">Testimonials</Nav.Link>
            </Nav>
          </Col>

          {/* Column 3 */}
          <Col xs={6} md={2} className="text-center text-md-start">
            <h5 className="fw-bold">Solutions</h5>
            <Nav className="flex-column">
              <Nav.Link href="#">Selling tips</Nav.Link>
              <Nav.Link href="#">HR application</Nav.Link>
              <Nav.Link href="#">E-sign</Nav.Link>
            </Nav>
          </Col>

          {/* Column 4 */}
          <Col xs={6} md={2} className="text-center text-md-start">
            <h5 className="fw-bold">About us</h5>
            <Nav className="flex-column">
              <Nav.Link href="#">Our Team</Nav.Link>
              <Nav.Link href="#">Our Blog</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Col>
        </Row>

        {/* Footer bottom text */}
        <Row className="mt-4">
          <Col className="text-center text-muted">
            © {new Date().getFullYear()} Swiftly. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
