import React, { useState } from 'react';
import axios from 'axios';
import { Container, Modal, Button, Spinner } from 'react-bootstrap';
import CityComponent from './components/CityComponent';
import WeatherComponent from './components/WeatherComponent';

// NOTE: Replace this with your actual OpenWeatherMap API key
const API_KEY = "e593786630b2698692466450b5b12127"; 

function App() {
  const [city, updateCity] = useState('');
  const [weather, updateWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  
  // UI States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => setShowModal(false);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setErrorMsg('');
    
    try {
      // Fetch Current Weather
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      // Fetch 5-Day Forecast
      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      // Extract one forecast per day (OpenWeatherMap returns data every 3 hours)
      const dailyData = forecastResponse.data.list.filter(reading => reading.dt_txt.includes("12:00:00"));
      
      updateWeather(weatherResponse.data);
      setForecast(dailyData);
    } catch (error) {
      // Robust error handling
      if (error.response && error.response.status === 404) {
        setErrorMsg("City not found. Please check the spelling and try again.");
      } else {
        setErrorMsg("An error occurred while fetching the weather data.");
      }
      setShowModal(true);
      updateWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <h3 className="text-center mt-3 mb-4">React Live Weather App</h3>

      {/* Loading Spinner */}
      {loading && (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {/* Conditional Rendering: Show Weather if data exists, otherwise show Search */}
      {!loading && weather ? (
        <WeatherComponent 
          weather={weather} 
          forecast={forecast}
          resetWeather={() => updateWeather(null)} 
        />
      ) : (
        !loading && <CityComponent updateCity={updateCity} fetchWeather={fetchWeather} />
      )}

      {/* Error Handling Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-danger">Error</Modal.Title>
        </Modal.Header>
        <Modal.Body>{errorMsg}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default App;