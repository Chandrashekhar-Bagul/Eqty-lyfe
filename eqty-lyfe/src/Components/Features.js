import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function Features() {
  return (
    <section className="bg-success text-white py-5 px-5">
      <Container>
        <h5 className='text-center text-warning mb-2'>WHAT CAN I USE HOME EQUITY FOR?</h5>
        <h2 className="text-center mb-5">Don’t miss out on your potential</h2>

        {/* First Row */}
        <Row className="g-4 mb-4">
          <Col xs={12} sm={6} md={6}>
            <Card className="h-100 text-dark">
              <Card.Body className="pt-1">
                <Card.Title>Fund an education</Card.Title>
                <Card.Text>Lorem ipsum dolor sit amet consectetur adipiscing elit.</Card.Text>
              </Card.Body>
              
              {/* Image */}
              <Card.Img variant="top" src="/images/Frame 39.png" className="mb-3" />

              {/* Button below image with gap */}
              <div className="px-3 pb-3">
                <Button variant="warning" className="w-100">
                  FIND OUT MORE &rarr;
                </Button>
              </div>
            </Card>
          </Col>

          <Col xs={12} sm={6} md={6}>
            <Card className="h-100 text-dark">
              <Card.Body className="pt-1">
                <Card.Title>Live more comfortably</Card.Title>
                <Card.Text>Lorem ipsum dolor sit amet consectetur adipiscing elit.</Card.Text>
              </Card.Body>
              <Card.Img variant="top" src="/images/Frame 39 (1).png" className="mb-3" />
              <div className="px-3 pb-3">
                <Button variant="warning" className="w-100">
                  FIND OUT MORE &rarr;
                </Button>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Second Row */}
        <Row className="g-4">
          <Col xs={12} sm={6} md={6}>
            <Card className="h-100 text-dark">
              <Card.Body className="pt-1">
                <Card.Title>Long-term real estate investment</Card.Title>
                <Card.Text>Lorem ipsum dolor sit amet consectetur adipiscing elit.</Card.Text>
              </Card.Body>
              <Card.Img variant="top" src="/images/Frame 39 (2).png" className="mb-3" />
              <div className="px-3 pb-3">
                <Button variant="warning" className="w-100">
                  FIND OUT MORE &rarr;
                </Button>
              </div>
            </Card>
          </Col>

          <Col xs={12} sm={6} md={6}>
            <Card className="h-100 text-dark">
              <Card.Body className="pt-1">
                <Card.Title>Fund your own business</Card.Title>
                <Card.Text>Lorem ipsum dolor sit amet consectetur adipiscing elit.</Card.Text>
              </Card.Body>
              <Card.Img variant="top" src="/images/Frame 39 (3).png" className="mb-3" />
              <div className="px-3 pb-3">
                <Button variant="warning" className="w-100">
                  FIND OUT MORE &rarr;
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
