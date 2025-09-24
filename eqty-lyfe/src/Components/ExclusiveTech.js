import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

export default function ExclusiveTech() {
  return (
    <>
      {/* Top Section */}
      <section className="py-5" style={{ backgroundColor: '#f4f8f0' }}>
        <Container>
          <Row className="mb-4">
            <Col>
              <p className="text-uppercase mb-1" style={{ color: '#b4a769', fontWeight: '600' }}>
                Exclusive Application Technology
              </p>
              <h2 className="fw-bold">
                Streamlined, all-in-one <br /> application platform
              </h2>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-3">
              <div className="p-4 bg-white h-100 rounded shadow-sm">
                <h5 className="fw-bold">All your documents in one place</h5>
                <p className="text-muted small mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eu ipsum.
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-3">
              <div className="p-4 bg-white h-100 rounded shadow-sm">
                <h5 className="fw-bold">Calculate your investment before, during, and after</h5>
                <p className="text-muted small mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-3">
              <div className="p-4 bg-white h-100 rounded shadow-sm">
                <h5 className="fw-bold">Receive your funds without ever leaving the platform</h5>
                <p className="text-muted small mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Email Subscribe Section */}
      <section className="py-5" style={{ backgroundColor: '#024731' }}>
        <Container className="text-center text-white">
          <h3 className="mb-3">
            Your investment journey starts <span style={{ color: '#F2C94C' }}>today</span>
          </h3>
          <Form className="d-flex justify-content-center">
            <Form.Control
              type="email"
              placeholder="Your Email Address"
              style={{ maxWidth: '300px', marginRight: '10px' }}
            />
            <Button variant="light" style={{ color: '#024731', fontWeight: 'bold' }}>
              SIGN UP NOW
            </Button>
          </Form>
          <p className="mt-3 small">
            ALREADY SIGNED UP? <a href="#!" className="text-white text-decoration-underline">SIGN IN</a>
          </p>
        </Container>
      </section>
    </>
  );
}
