import React from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';

const CityComponent = ({ updateCity, fetchWeather }) => {
  return (
    <Container className="mt-5 text-center">
      <Row className="justify-content-center">
        <Col md={6}>
          <Form onSubmit={fetchWeather}>
            <Form.Group className="mb-3" controlId="formCityName">
              <Form.Label>Find Weather of your city</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter city name" 
                onChange={(e) => updateCity(e.target.value)}
                required 
              />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100">
              Search
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default CityComponent;