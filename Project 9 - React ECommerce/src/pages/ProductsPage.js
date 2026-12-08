// src/pages/ProductsPage.js
import React from 'react';
import { Container } from 'react-bootstrap';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

const ProductsPage = () => {
    return (
        <section style={{ padding: '60px 20px', backgroundColor: '#111' }}>
            <Container>
                <h2 className="section-title">Our Products</h2>
                <p className="text-center text-muted mb-5" style={{ fontSize: '1.1rem' }}>
                    Browse our collection of premium tech accessories and gear.
                </p>
                <ProductGrid products={products} />
            </Container>
        </section>
    );
};

export default ProductsPage;