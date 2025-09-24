import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function CashToday() {
  return (
    <section className="bg-light" style={{ minHeight: '100vh' }}>
      <Container fluid className="h-100">
        <Row className="h-100 g-0">

          {/* Text Column with top spacing */}
          <Col
            md={6}
            className="d-flex flex-column text-center"
            style={{ paddingTop: '200px', paddingBottom: '50px' }} // top and bottom spacing
          >
            <h2>
              We provide <span className="text-warning">cash today</span> for a share of your home’s future value.
            </h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec elit at dolor placerat.</p>
            <div className="d-flex flex-column flex-md-row align-items-center gap-1">

              <Button
                variant="success"
                style={{ marginLeft: '60px', marginTop: '5px' }}
              >
                GET STARTED
              </Button>
            </div>


          </Col>

          {/* Image Column */}
          <Col md={6} className="p-0">
            <img
              src="/images/Frame 64.png"
              alt="Graph"
              className="w-100 h-100"
              style={{ objectFit: 'cover', display: 'block' }}
            />
          </Col>

        </Row>
      </Container>
    </section>
  );
}
