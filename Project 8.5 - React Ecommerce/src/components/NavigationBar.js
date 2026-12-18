// src/components/NavigationBar.js
import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';

const NavigationBar = () => {
    const { getTotalItems } = useCart();
    const location = useLocation();
    const totalItems = getTotalItems();

    return (
        <Navbar expand="lg" className="bg-dark border-bottom" style={{ borderColor: '#2a2a2a' }}>
            <Container>
                <Navbar.Brand as={Link} to="/" className="text-white fw-bold fs-3">
                    <span style={{ color: '#00ff88' }}>Gear</span>Hub
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0">
                    <span className="navbar-toggler-icon"></span>
                </Navbar.Toggle>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-lg-center gap-lg-3">
                        <Nav.Link
                            as={Link}
                            to="/"
                            className={`text-white ${location.pathname === '/' ? 'active-nav' : ''}`}
                            style={{
                                fontWeight: 500,
                                borderBottom: location.pathname === '/' ? '2px solid #00ff88' : 'none',
                                paddingBottom: '4px',
                            }}
                        >
                            Home
                        </Nav.Link>
                        <Nav.Link
                            as={Link}
                            to="/products"
                            className={`text-white ${location.pathname === '/products' ? 'active-nav' : ''}`}
                            style={{
                                fontWeight: 500,
                                borderBottom: location.pathname === '/products' ? '2px solid #00ff88' : 'none',
                                paddingBottom: '4px',
                            }}
                        >
                            Products
                        </Nav.Link>
                        <Nav.Link
                            as={Link}
                            to="/signup"
                            className={`text-white ${location.pathname === '/signup' ? 'active-nav' : ''}`}
                            style={{
                                fontWeight: 500,
                                borderBottom: location.pathname === '/signup' ? '2px solid #00ff88' : 'none',
                                paddingBottom: '4px',
                            }}
                        >
                            Sign Up
                        </Nav.Link>
                        <Nav.Link
                            as={Link}
                            to="/cart"
                            className="position-relative text-white"
                            style={{ fontWeight: 500 }}
                        >
                            <FaShoppingCart size={22} />
                            {totalItems > 0 && (
                                <Badge
                                    bg="success"
                                    pill
                                    className="position-absolute top-0 start-100 translate-middle"
                                    style={{ backgroundColor: '#00ff88', color: '#111', fontSize: '0.7rem' }}
                                >
                                    {totalItems}
                                </Badge>
                            )}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavigationBar;