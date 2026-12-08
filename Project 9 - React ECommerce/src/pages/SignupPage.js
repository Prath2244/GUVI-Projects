// src/pages/SignupPage.js
import React from 'react';
import { Container } from 'react-bootstrap';
import SignupForm from '../components/SignupForm';

const SignupPage = () => {
    return (
        <section style={{ padding: '60px 20px', minHeight: '80vh', backgroundColor: '#111', display: 'flex', alignItems: 'center' }}>
            <Container>
                <SignupForm />
            </Container>
        </section>
    );
};

export default SignupPage;