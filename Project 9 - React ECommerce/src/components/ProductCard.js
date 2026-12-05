// src/components/ProductCard.js
import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <Card className="product-card h-100 bg-dark-custom border-secondary">
            <Card.Img
                variant="top"
                src={product.image}
                alt={product.name}
                style={{ height: '200px', objectFit: 'contain', padding: '12px', background: '#1a1a1a' }}
            />
            <Card.Body className="d-flex flex-column">
                <Card.Title className="text-white fw-bold">{product.name}</Card.Title>
                <Card.Text className="text-muted small">{product.description}</Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="text-success-custom fw-bold fs-5">${product.price.toFixed(2)}</span>
                    <Button
                        variant="success"
                        size="sm"
                        onClick={() => addToCart(product)}
                        className="fw-bold"
                        style={{ backgroundColor: '#00ff88', borderColor: '#00ff88', color: '#111' }}
                    >
                        Add to Cart
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ProductCard;