import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function LumpSum() {
  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="align-items-center">
          
          {/* Image Column */}
          <Col md={6} className="d-flex justify-content-center">
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '20px',
                padding: '20px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <img
                src="/images/Frame 21.png"
                alt="Card"
                className="img-fluid"
                style={{ Width: '477px', height: '452px', Top:'35px',left:'38px', Radius:'8px' }}
              />
            </div>
          </Col>

          {/* Text Column */}
          <Col md={6} className="d-flex flex-column justify-content-center">
            <h4 className="text-warning">Our Solutions</h4>
            <h2>EQTY LYFE Lump Sum</h2>
            <ul>
              <li>10 year investment duration</li>
              <li>Market-proof low interest rate</li>
              <li>No monthly payment</li>
              <li>No income or employment requirement</li>
            </ul>
            <Button variant="warning">EXPLORE LUMP SUM SOLUTION &rarr;</Button>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
