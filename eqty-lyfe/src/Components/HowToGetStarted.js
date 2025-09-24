import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const HowToGetStartedSection = () => {
  return (
    <div className="bg-light py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <p className="text-success fw-bold">HOW TO GET STARTED</p>
            <h2 className="display-5 fw-bold">Simple process, lasting impact.</h2>
            <p className="fs-5 mt-3">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
              libero et velit interdum, ac aliquet odio mattis.
            </p>
            <Button variant="success" className="fw-bold mt-4">
              GET STARTED NOW
            </Button>
          </Col>
          <Col md={6} className="mt-4 mt-md-0">
            <Card className="mb-3 border-0 shadow-sm p-4 rounded-3">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="rounded-circle bg-success text-white fw-bold d-flex justify-content-center align-items-center me-3" style={{ width: '30px', height: '30px' }}>1</div>
                  <h5 className="mb-0">Submit an online application</h5>
                </div>
                <p className="text-secondary">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
                  libero et velit interdum, ac aliquet odio mattis.
                </p>
              </Card.Body>
            </Card>
            {/* Repeat for step 2 and 3 */}
            <Card className="mb-3 border-0 shadow-sm p-4 rounded-3">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="rounded-circle bg-success text-white fw-bold d-flex justify-content-center align-items-center me-3" style={{ width: '30px', height: '30px' }}>2</div>
                  <h5 className="mb-0">Schedule an appraisal with our certified undertakers</h5>
                </div>
                <p className="text-secondary">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
                  libero et velit interdum, ac aliquet odio mattis.
                </p>
              </Card.Body>
            </Card>
            <Card className="mb-3 border-0 shadow-sm p-4 rounded-3">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="rounded-circle bg-success text-white fw-bold d-flex justify-content-center align-items-center me-3" style={{ width: '30px', height: '30px' }}>3</div>
                  <h5 className="mb-0">Choose how to receive your funds!</h5>
                </div>
                <p className="text-secondary">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
                  libero et velit interdum, ac aliquet odio mattis.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HowToGetStartedSection;