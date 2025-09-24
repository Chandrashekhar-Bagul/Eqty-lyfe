import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function TechSolution() {
  return (
    <section className="bg-success text-white" style={{ minHeight: '100vh' }} id="tech">
      <Container className="h-100">
        <Row className="h-100 align-items-center">
          {/* Text Column */}
          <Col xs={12} md={6}>
            <h3 class='text-warning p-2 m-2'>EXCLUSIVE TECHNOLOGY</h3>
            <h1 class=''>The simplest way to visualize your home equity investments</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
            <Button variant="light">VISUALISIZE MY HOME VALUE</Button>
          </Col>

          {/* Image Column */}
          <Col xs={12} md={6} className="py-10"> {/* Adds top and bottom padding */}
            <img
              src="/images/Frame 89.png"
              alt="Chart"
              className="img-fluid rounded shadow"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Col>

        </Row>
      </Container>
    </section>
  );
}
