import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function PayAndInvest() {
  return (
    <section className="py-5 bg-light">
      <Container>
        {/* Row 1 */}
        <Row className="align-items-center mb-5">
          
          <Col xs={12} md={6}>
            <img 
              src="/images/image 5.png" 
              alt="Example 1" 
              className="img-fluid rounded shadow"
            />
          </Col>
          <Col xs={12} md={6}>
            <h1>Pay and invest on-the-go, in any form</h1>
            <h6>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</h6><br></br>
           <p class='text-success'>TRY OUR TECH SOLUTIONS &rarr;</p>
            {/* <Button variant="success">Action 1</Button> */}
          </Col>
        </Row>

        {/* Row 2 */}
        <Row className="align-items-center mb-5">
          <Col xs={12} md={6} className="order-md-2"> {/* Image first on larger screens */}
            <img 
              src="/images/image 6.png" 
              alt="Example 2" 
              className="img-fluid rounded shadow"
            />
          </Col>
          <Col xs={12} md={6} className="order-md-1">
            <h1>Have full control over your payment schedule</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
            <p class="text-success">TRY OUR TECH SOLUTION &rarr;</p>
          </Col>
        </Row>

        {/* Row 3 */}
        <Row className="align-items-center">
             <Col xs={12} md={6}>
            <img 
              src="/images/image 7.png" 
              alt="Example 3" 
              className="img-fluid rounded shadow"
            />
          </Col>
          <Col xs={12} md={6}>
            <h1>Always chat with real, expert financial advisors</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
            <p class="text-success">TRY OUR TECH SOLUTION &rarr;</p>
          </Col>
         
        </Row>
      </Container>
    </section>
  );
}
