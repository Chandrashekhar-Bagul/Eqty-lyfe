import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function TestimonialsSection() {
  return (
    <>
      {/* ===================== 1. Karen's Story ===================== */}
      <section className="py-5" style={{ backgroundColor: '#f4f8f0' }}>
        <Container>
          <Row className="align-items-center flex-column flex-md-row">
            <Col md={6} className="mb-3">
              <img
                src="/images/image 8.png"
                alt="Karen's story"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={6}>
              <p
                className="text-uppercase mb-2"
                style={{
                  color: '#b4a769',
                  fontWeight: 600,
                  letterSpacing: '1px',
                }}
              >
                Customer Testimonial
              </p>
              <h2 className="fw-bold mb-3">
                Hear Karen’s Investment and <br /> Retirement Story
              </h2>
              <p className="text-muted">
                Learn about investing with COTF in 2023. Learn how our client
                Karen retired early and secured her future with our all-in-one
                platform.
              </p>
              <div
                className="p-4 bg-dark text-white rounded mt-3"
                style={{ fontStyle: 'italic', fontSize: '0.95rem' }}
              >
                “I was able to pay off my debt faster and retire sooner thanks
                to COTF’s platform.”
                <br />
                <span className="small d-block mt-2">— Karen, Beach</span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== 2. Other Testimonials ===================== */}
      <section className="py-5">
        <Container>
          <Row className="mb-4 text-center">
            <Col>
              <h3 className="fw-bold">Hear from hundreds like Karen</h3>
              <p className="text-muted mb-0">
                Learn how clients achieve success, personalize strategies, and
                plan their retirement.
              </p>
            </Col>
          </Row>

          {/* ===================== Emily ===================== */}
          <Row className="align-items-center mb-5 flex-column flex-md-row">
            <Col md={4} className="mb-3 position-relative">
              <img
                src="/images/image 9 (1).png"
                alt="Emily"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={8}>
             <h5 className="fw-bold">Emily, 32, California</h5>
              <p className="small text-muted">Use Case: Small Business Owner</p>
              <div
                className="p-3 bg-dark text-white rounded shadow testimonial-box mb-2"
                style={{ fontStyle: 'italic', fontSize: '0.95rem' }}
              >
                “I started my own business with the help of COTF and reached
                my dream early.”
                <Button
                  variant="link"
                  className="p-0 fw-bold d-block mt-2"
                  style={{ color: '#b4a769' }}
                >
                  LEARN MORE ABOUT EMILY →
                </Button>
              </div>
             
            </Col>
          </Row>

          {/* ===================== John ===================== */}
          <Row className="align-items-center mb-5 flex-column flex-md-row-reverse">
            <Col md={4} className="mb-3">
              <img
                src="/images/image 12.png"
                alt="John"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={8}>
            <h5 className="fw-bold">John, 25, New York</h5>
              <p className="small text-muted">Use Case: Higher Education</p>
              <div
                 className="p-3 bg-dark text-white rounded shadow testimonial-box mb-2"
                style={{ fontStyle: 'italic', fontSize: '0.95rem' }}
              >
                “The platform helped me manage my student loans effectively
                and save for the future.”
                <Button
                 variant="link"
                  className="p-0 fw-bold d-block mt-2"
                  style={{ color: '#b4a769' }}
                >
                  LEARN MORE ABOUT JOHN →
                </Button>
              </div>
              
            </Col>
          </Row>

          {/* ===================== Sarah ===================== */}
          <Row className="align-items-center mb-5 flex-column flex-md-row">
            <Col md={4} className="mb-3">
              <img
                src="/images/image 9.png"
                alt="Sarah"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={8}>
            <h5 className="fw-bold">Sarah, 28, Texas</h5>
              <p className="small text-muted">Use Case: New Business</p>
              <div
                 className="p-3 bg-dark text-white rounded shadow testimonial-box mb-2"
                style={{ fontStyle: 'italic', fontSize: '0.95rem' }}
              >
                “I started my new business with the help of COTF and reached
                my goals faster.”
                <Button
                  variant="link"
                  className="p-0 fw-bold d-block mt-2"
                  style={{ color: '#b4a769' }}
                >
                  LEARN MORE ABOUT SARAH →
                </Button>
              </div>
              
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
