import React from 'react';
import { Container, Card, Row, Col, Image, Button } from 'react-bootstrap';
import { WeatherIcons } from '../WeatherIcons';

const WeatherComponent = ({ weather, forecast, resetWeather }) => {
  // Timestamp handling (hours and minutes)
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <Container className="mt-4">
      <Button variant="outline-secondary" className="mb-3" onClick={resetWeather}>
        &larr; Back to Search
      </Button>
      
      {/* Current Weather Card */}
      <Card className="text-center shadow-sm mb-4">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6}>
              <h2 className="display-4">
                {Math.round(weather.main.temp)}°C
              </h2>
              <h4>{weather.name}, {weather.sys.country}</h4>
              <p className="text-capitalize text-muted">{weather.weather[0].description}</p>
            </Col>
            <Col md={6}>
              <Image 
                src={WeatherIcons[weather.weather[0].icon]} 
                alt="Weather Icon" 
                fluid 
                style={{ width: '150px' }} 
              />
            </Col>
          </Row>
          <hr />
          <Row className="mt-3">
            <Col><strong>Humidity:</strong> <br/>{weather.main.humidity}%</Col>
            <Col><strong>Wind:</strong> <br/>{weather.wind.speed} m/s</Col>
            <Col><strong>Sunrise:</strong> <br/>{formatTime(weather.sys.sunrise)}</Col>
            <Col><strong>Sunset:</strong> <br/>{formatTime(weather.sys.sunset)}</Col>
          </Row>
        </Card.Body>
      </Card>

      {/* 5-Day Forecast */}
      <h4 className="mb-3 mt-5">5-Day Forecast</h4>
      <Row>
        {forecast.map((item, index) => {
          // The API returns data every 3 hours. We filter in App.js to pass only 1 per day.
          const date = new Date(item.dt * 1000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
          return (
            <Col key={index} xs={6} md={2} className="mb-3 flex-grow-1">
              <Card className="text-center h-100 shadow-sm">
                <Card.Body>
                  <h6>{date}</h6>
                  <Image 
                    src={WeatherIcons[item.weather[0].icon]} 
                    alt="Forecast Icon" 
                    style={{ width: '50px' }} 
                  />
                  <p className="mb-0 fs-5">{Math.round(item.main.temp)}°C</p>
                  <small className="text-muted text-capitalize">{item.weather[0].description}</small>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default WeatherComponent;