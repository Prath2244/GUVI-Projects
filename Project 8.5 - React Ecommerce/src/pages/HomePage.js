// src/pages/HomePage.js
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <>
            <section className="hero-section">
                <h1 className="hero-title">
                    Welcome to <span>GearHub</span>
                </h1>
                <p className="hero-subtitle">
                    Discover premium tech gear — from wireless headsets to mechanical keyboards.
                    Elevate your setup with the best in class.
                </p>
                <Button
                    as={Link}
                    to="/products"
                    variant="success"
                    size="lg"
                    className="fw-bold px-5 py-3"
                    style={{ backgroundColor: '#00ff88', borderColor: '#00ff88', color: '#111' }}
                >
                    Shop Now
                </Button>
            </section>

            <section style={{ padding: '60px 20px', backgroundColor: '#111' }}>
                <Container>
                    <h2 className="section-title">Why Choose GearHub?</h2>
                    <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="p-4 rounded-3" style={{ background: '#1a1a1a', borderBottom: '4px solid #00ff88' }}>
                                <h3 style={{ color: '#00ff88' }}>⚡ Premium Quality</h3>
                                <p className="text-muted">Curated products from top brands, built to last.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4 rounded-3" style={{ background: '#1a1a1a', borderBottom: '4px solid #00ff88' }}>
                                <h3 style={{ color: '#00ff88' }}>🚚 Fast Shipping</h3>
                                <p className="text-muted">Get your gear delivered to your doorstep in no time.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4 rounded-3" style={{ background: '#1a1a1a', borderBottom: '4px solid #00ff88' }}>
                                <h3 style={{ color: '#00ff88' }}>💯 100% Secure</h3>
                                <p className="text-muted">Shop with confidence — your data is always protected.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default HomePage;