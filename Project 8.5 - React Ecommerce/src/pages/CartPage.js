// src/pages/CartPage.js
import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { FaShoppingCart } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
    const totalPrice = getTotalPrice();

    if (cartItems.length === 0) {
        return (
            <section style={{ padding: '80px 20px', minHeight: '70vh', backgroundColor: '#111' }}>
                <Container>
                    <div className="empty-cart">
                        <FaShoppingCart size={60} className="text-muted mb-4" />
                        <h3>Your cart is empty</h3>
                        <p className="text-muted">Looks like you haven't added any items yet.</p>
                        <Button
                            as={Link}
                            to="/products"
                            variant="success"
                            className="fw-bold mt-3"
                            style={{ backgroundColor: '#00ff88', borderColor: '#00ff88', color: '#111' }}
                        >
                            Start Shopping
                        </Button>
                    </div>
                </Container>
            </section>
        );
    }

    return (
        <section style={{ padding: '60px 20px', minHeight: '70vh', backgroundColor: '#111' }}>
            <Container>
                <h2 className="section-title">Your Cart</h2>
                <Row>
                    <Col lg={8}>
                        {cartItems.map((item) => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
                                onRemove={() => removeFromCart(item.id)}
                            />
                        ))}
                        <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={clearCart}
                            className="mt-2"
                        >
                            Clear Cart
                        </Button>
                    </Col>
                    <Col lg={4}>
                        <div className="cart-total">
                            <h4>Order Summary</h4>
                            <hr style={{ borderColor: '#2a2a2a' }} />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Items:</span>
                                <span>{cartItems.reduce((sum, i) => sum + i.quantity, 0)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Total:</span>
                                <span className="fs-4 fw-bold" style={{ color: '#00ff88' }}>
                                    ${totalPrice.toFixed(2)}
                                </span>
                            </div>
                            <Button
                                variant="success"
                                className="w-100 fw-bold py-2"
                                style={{ backgroundColor: '#00ff88', borderColor: '#00ff88', color: '#111' }}
                                onClick={() => alert('Checkout functionality coming soon!')}
                            >
                                Proceed to Checkout
                            </Button>
                            <Button
                                as={Link}
                                to="/products"
                                variant="outline-secondary"
                                className="w-100 mt-2"
                                style={{ borderColor: '#444', color: '#ddd' }}
                            >
                                Continue Shopping
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default CartPage;