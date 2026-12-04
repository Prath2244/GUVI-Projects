// src/components/CartItem.js
import React from 'react';
import { Button, Form } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
                <h5>{item.name}</h5>
                <span className="price">${item.price.toFixed(2)}</span>
                <div className="text-muted small">Total: ${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div className="d-flex align-items-center gap-2">
                <Form.Control
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => onUpdateQuantity(parseInt(e.target.value) || 1)}
                    style={{ width: '70px', background: '#222', borderColor: '#333', color: '#fff' }}
                />
                <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => onRemove(item.id)}
                    className="d-flex align-items-center"
                >
                    <FaTrash />
                </Button>
            </div>
        </div>
    );
};

export default CartItem;