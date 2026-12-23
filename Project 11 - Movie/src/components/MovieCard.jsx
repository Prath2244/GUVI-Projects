import React from 'react';
import { Card, Button } from 'react-bootstrap';

function MovieCard({ movie, onClick }) {
  const posterSrc = movie.Poster !== "N/A" 
    ? movie.Poster 
    : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <Card className="h-100 shadow-sm border-0 bg-light">
      <Card.Img 
        variant="top" 
        src={posterSrc} 
        alt={movie.Title} 
        style={{ height: '350px', objectFit: 'cover' }} 
        className="rounded-top"
      />
      <Card.Body className="d-flex flex-column text-center">
        <Card.Title className="fs-6 fw-bold">{movie.Title}</Card.Title>
        <Card.Text className="text-muted small mb-3">{movie.Year}</Card.Text>
        <Button 
          variant="outline-primary" 
          size="sm"
          className="mt-auto w-100" 
          onClick={onClick}
        >
          Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;