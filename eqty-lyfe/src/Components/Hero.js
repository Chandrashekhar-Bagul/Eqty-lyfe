import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function Hero() {
  return (
    <section style={{ backgroundColor: '#004B37' }} className="py-5">
      <Container fluid className="p-0">
        <Row className="g-0 align-items-stretch">
          
          {/* Text Column */}
          <Col
            md={6}
            className="d-flex flex-column justify-content-center text-white p-5"
          >
            <h1>Put your home equity to work</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec
              elit at dolor placerat.
            </p>

            {/* Buttons on same line */}
            <div className="d-flex gap-3 mt-3">
              <Button
                variant="light"
                className="px-4 py-2 flex-grow-1"
                style={{ fontSize: '1.1rem' }} // slightly bigger
              >
                Type Your Home Address
              </Button>

              <Button variant="success" className="px-4 py-2">
                GET ESTIMATE
              </Button>
            </div>
          </Col>

          {/* Image Column */}
          <Col md={6} className="p-0">
            <img
              src="/images/image 2.png"
              alt="House"
              className="w-100 h-100"
              style={{ objectFit: 'cover', display: 'block' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
