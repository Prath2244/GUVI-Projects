import React, { useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';

const API_KEY = '119f6e8c'; // <-- Paste your 8-character key here

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a movie title.");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      if (response.data.Response === "True") {
        setMovies(response.data.Search);
      } else {
        setError(response.data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetails = async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
      if (response.data.Response === "True") {
        setSelectedMovie(response.data);
        setShowModal(true);
      } else {
        setError(response.data.Error);
      }
    } catch (err) {
      setError("Failed to load movie details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: '1200px' }}>
      <h1 className="text-center mb-4 fw-light">Movie Search</h1>
      
      <Form onSubmit={searchMovies} className="mb-5 d-flex justify-content-center">
        <Form.Group className="d-flex w-100" style={{ maxWidth: '600px' }}>
          <Form.Control 
            type="text" 
            placeholder="Search for a movie..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="me-2 shadow-sm"
          />
          <Button variant="primary" type="submit" disabled={loading} className="shadow-sm px-4">
            Search
          </Button>
        </Form.Group>
      </Form>

      {error && <Alert variant="danger" className="text-center shadow-sm">{error}</Alert>}

      {loading && !showModal && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      <Row className="g-4">
        {movies.map((movie) => (
          <Col key={movie.imdbID} xs={12} sm={6} md={4} lg={3}>
            <MovieCard movie={movie} onClick={() => getMovieDetails(movie.imdbID)} />
          </Col>
        ))}
      </Row>

      {selectedMovie && (
        <MovieModal 
          show={showModal} 
          onHide={() => setShowModal(false)} 
          movie={selectedMovie} 
          loading={loading} 
        />
      )}
    </Container>
  );
}

export default App;