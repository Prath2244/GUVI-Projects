import React from 'react';
import { Modal, Button, Row, Col, Badge, Spinner } from 'react-bootstrap';

function MovieModal({ show, onHide, movie, loading }) {
  if (!movie) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      {loading ? (
        <div className="p-5 text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <>
          <Modal.Header closeButton className="border-0 pb-0">
            <Modal.Title className="fw-bold">{movie.Title} <span className="text-muted fs-5">({movie.Year})</span></Modal.Title>
          </Modal.Header>
          <Modal.Body className="pt-3">
            <Row>
              <Col md={5} className="mb-3 mb-md-0 text-center">
                <img 
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"} 
                  alt={movie.Title} 
                  className="img-fluid rounded shadow-sm" 
                  style={{ maxHeight: '400px' }}
                />
              </Col>
              <Col md={7}>
                <div className="mb-3">
                  {movie.Genre.split(', ').map((g, index) => (
                    <Badge bg="secondary" className="me-2 fw-normal" key={index}>{g}</Badge>
                  ))}
                </div>
                
                <p className="text-muted">{movie.Plot}</p>

                <div className="small mb-4">
                  <p className="mb-1"><strong>Director:</strong> {movie.Director}</p>
                  <p className="mb-1"><strong>Cast:</strong> {movie.Actors}</p>
                  <p className="mb-1"><strong>Runtime:</strong> {movie.Runtime}</p>
                </div>

                {movie.Ratings && movie.Ratings.length > 0 && (
                  <div className="bg-light p-3 rounded">
                    <h6 className="fw-bold mb-2">Ratings</h6>
                    {movie.Ratings.map((rating, index) => (
                      <div key={index} className="d-flex justify-content-between small py-1 border-bottom border-white">
                        <span className="text-muted">{rating.Source}</span>
                        <strong className="text-dark">{rating.Value}</strong>
                      </div>
                    ))}
                  </div>
                )}
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="light" onClick={onHide}>Close</Button>
          </Modal.Footer>
        </>
      )}
    </Modal>
  );
}

export default MovieModal;