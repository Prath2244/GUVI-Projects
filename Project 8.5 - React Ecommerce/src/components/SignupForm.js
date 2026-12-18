// src/components/SignupForm.js
import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const SignupForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [touched, setTouched] = useState({
        username: false,
        email: false,
        password: false,
        confirmPassword: false,
    });

    const [submitted, setSubmitted] = useState(false);
    const [formValid, setFormValid] = useState(false);

    // Validation functions
    const validateUsername = (value) => {
        if (!value || value.trim().length === 0) return 'Username is required.';
        if (value.trim().length < 3) return 'Username must be at least 3 characters.';
        return '';
    };

    const validateEmail = (value) => {
        if (!value || value.trim().length === 0) return 'Email is required.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        return '';
    };

    const validatePassword = (value) => {
        if (!value || value.length === 0) return 'Password is required.';
        if (value.length < 8) return 'Password must be at least 8 characters.';
        let score = 0;
        if (/[a-z]/.test(value)) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/[0-9]/.test(value)) score++;
        if (/[^a-zA-Z0-9]/.test(value)) score++;
        if (score < 3) return 'Password must include uppercase, lowercase, number, and special character.';
        return '';
    };

    const validateConfirmPassword = (value) => {
        if (!value || value.length === 0) return 'Please confirm your password.';
        if (value !== formData.password) return 'Passwords do not match.';
        return '';
    };

    const getFieldError = (field) => {
        const value = formData[field];
        switch (field) {
            case 'username':
                return validateUsername(value);
            case 'email':
                return validateEmail(value);
            case 'password':
                return validatePassword(value);
            case 'confirmPassword':
                return validateConfirmPassword(value);
            default:
                return '';
        }
    };

    const isFieldValid = (field) => {
        if (!touched[field]) return null;
        const error = getFieldError(field);
        return error === '';
    };

    const getFieldStatus = (field) => {
        const valid = isFieldValid(field);
        if (valid === null) return null;
        return valid;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const isFormValid = () => {
        const usernameError = validateUsername(formData.username);
        const emailError = validateEmail(formData.email);
        const passwordError = validatePassword(formData.password);
        const confirmError = validateConfirmPassword(formData.confirmPassword);
        return (
            usernameError === '' &&
            emailError === '' &&
            passwordError === '' &&
            confirmError === '' &&
            formData.username.trim() !== '' &&
            formData.email.trim() !== '' &&
            formData.password !== '' &&
            formData.confirmPassword !== ''
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mark all fields as touched
        setTouched({
            username: true,
            email: true,
            password: true,
            confirmPassword: true,
        });

        if (isFormValid()) {
            setSubmitted(true);
            setFormValid(true);
            // Simulate submission
            console.log('Form submitted:', formData);
            // Reset after success (optional)
            // setTimeout(() => {
            //   setSubmitted(false);
            //   setFormValid(false);
            //   setFormData({ username: '', email: '', password: '', confirmPassword: '' });
            //   setTouched({ username: false, email: false, password: false, confirmPassword: false });
            // }, 3000);
        } else {
            setFormValid(false);
        }
    };

    // Password strength indicators
    const getPasswordHints = () => {
        const pwd = formData.password;
        const checks = {
            length: pwd.length >= 8,
            lowercase: /[a-z]/.test(pwd),
            uppercase: /[A-Z]/.test(pwd),
            number: /[0-9]/.test(pwd),
            special: /[^a-zA-Z0-9]/.test(pwd),
        };
        return checks;
    };

    const hints = getPasswordHints();
    const allHintsPass = Object.values(hints).every((v) => v === true);

    return (
        <div className="signup-form-container">
            <div className="form-title">
                <h2>
                    Create <span>Account</span>
                </h2>
                <p className="text-muted" style={{ fontSize: '0.95rem' }}>
                    Join us and start shopping today!
                </p>
            </div>

            <Form onSubmit={handleSubmit} noValidate>
                {/* Username */}
                <Form.Group className="form-group">
                    <Form.Label>Username</Form.Label>
                    <div className="input-wrapper">
                        <Form.Control
                            type="text"
                            name="username"
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.username && !isFieldValid('username')}
                            isValid={touched.username && isFieldValid('username') === true}
                            className={touched.username && isFieldValid('username') === true ? 'is-valid' : ''}
                        />
                        {touched.username && isFieldValid('username') === true && (
                            <span className="valid-icon">
                                <FaCheckCircle />
                            </span>
                        )}
                        {touched.username && !isFieldValid('username') && (
                            <span className="invalid-icon">
                                <FaTimesCircle />
                            </span>
                        )}
                    </div>
                    {touched.username && !isFieldValid('username') && (
                        <div className="error-text">
                            <FaTimesCircle size={14} /> {getFieldError('username')}
                        </div>
                    )}
                    {touched.username && isFieldValid('username') === true && (
                        <div className="success-text">
                            <FaCheckCircle size={14} /> Username looks good!
                        </div>
                    )}
                </Form.Group>

                {/* Email */}
                <Form.Group className="form-group">
                    <Form.Label>Email Address</Form.Label>
                    <div className="input-wrapper">
                        <Form.Control
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.email && !isFieldValid('email')}
                            isValid={touched.email && isFieldValid('email') === true}
                        />
                        {touched.email && isFieldValid('email') === true && (
                            <span className="valid-icon">
                                <FaCheckCircle />
                            </span>
                        )}
                        {touched.email && !isFieldValid('email') && (
                            <span className="invalid-icon">
                                <FaTimesCircle />
                            </span>
                        )}
                    </div>
                    {touched.email && !isFieldValid('email') && (
                        <div className="error-text">
                            <FaTimesCircle size={14} /> {getFieldError('email')}
                        </div>
                    )}
                    {touched.email && isFieldValid('email') === true && (
                        <div className="success-text">
                            <FaCheckCircle size={14} /> Email is valid!
                        </div>
                    )}
                </Form.Group>

                {/* Password */}
                <Form.Group className="form-group">
                    <Form.Label>Password</Form.Label>
                    <div className="input-wrapper">
                        <Form.Control
                            type="password"
                            name="password"
                            placeholder="Create password"
                            value={formData.password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.password && !isFieldValid('password')}
                            isValid={touched.password && isFieldValid('password') === true}
                        />
                        {touched.password && isFieldValid('password') === true && (
                            <span className="valid-icon">
                                <FaCheckCircle />
                            </span>
                        )}
                        {touched.password && !isFieldValid('password') && (
                            <span className="invalid-icon">
                                <FaTimesCircle />
                            </span>
                        )}
                    </div>
                    {touched.password && !isFieldValid('password') && (
                        <div className="error-text">
                            <FaTimesCircle size={14} /> {getFieldError('password')}
                        </div>
                    )}
                    {touched.password && isFieldValid('password') === true && (
                        <div className="success-text">
                            <FaCheckCircle size={14} /> Strong password!
                        </div>
                    )}

                    {/* Password hints */}
                    {touched.password && !isFieldValid('password') && (
                        <div className="password-hint mt-2">
                            <div className="text-muted small">Password must contain:</div>
                            <ul>
                                <li>
                                    {hints.length ? (
                                        <span className="hint-pass">
                                            <FaCheckCircle size={12} /> 8+ characters
                                        </span>
                                    ) : (
                                        <span className="hint-fail">
                                            <FaTimesCircle size={12} /> 8+ characters
                                        </span>
                                    )}
                                </li>
                                <li>
                                    {hints.lowercase ? (
                                        <span className="hint-pass">
                                            <FaCheckCircle size={12} /> Lowercase letter
                                        </span>
                                    ) : (
                                        <span className="hint-fail">
                                            <FaTimesCircle size={12} /> Lowercase letter
                                        </span>
                                    )}
                                </li>
                                <li>
                                    {hints.uppercase ? (
                                        <span className="hint-pass">
                                            <FaCheckCircle size={12} /> Uppercase letter
                                        </span>
                                    ) : (
                                        <span className="hint-fail">
                                            <FaTimesCircle size={12} /> Uppercase letter
                                        </span>
                                    )}
                                </li>
                                <li>
                                    {hints.number ? (
                                        <span className="hint-pass">
                                            <FaCheckCircle size={12} /> Number
                                        </span>
                                    ) : (
                                        <span className="hint-fail">
                                            <FaTimesCircle size={12} /> Number
                                        </span>
                                    )}
                                </li>
                                <li>
                                    {hints.special ? (
                                        <span className="hint-pass">
                                            <FaCheckCircle size={12} /> Special character
                                        </span>
                                    ) : (
                                        <span className="hint-fail">
                                            <FaTimesCircle size={12} /> Special character
                                        </span>
                                    )}
                                </li>
                            </ul>
                        </div>
                    )}
                </Form.Group>

                {/* Confirm Password */}
                <Form.Group className="form-group">
                    <Form.Label>Confirm Password</Form.Label>
                    <div className="input-wrapper">
                        <Form.Control
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.confirmPassword && !isFieldValid('confirmPassword')}
                            isValid={touched.confirmPassword && isFieldValid('confirmPassword') === true}
                        />
                        {touched.confirmPassword && isFieldValid('confirmPassword') === true && (
                            <span className="valid-icon">
                                <FaCheckCircle />
                            </span>
                        )}
                        {touched.confirmPassword && !isFieldValid('confirmPassword') && (
                            <span className="invalid-icon">
                                <FaTimesCircle />
                            </span>
                        )}
                    </div>
                    {touched.confirmPassword && !isFieldValid('confirmPassword') && (
                        <div className="error-text">
                            <FaTimesCircle size={14} /> {getFieldError('confirmPassword')}
                        </div>
                    )}
                    {touched.confirmPassword && isFieldValid('confirmPassword') === true && (
                        <div className="success-text">
                            <FaCheckCircle size={14} /> Passwords match!
                        </div>
                    )}
                </Form.Group>

                <Button
                    type="submit"
                    className="btn-submit"
                    disabled={submitted && formValid}
                >
                    {submitted && formValid ? 'Signed Up ✓' : 'Create Account'}
                </Button>

                {submitted && formValid && (
                    <Alert variant="success" className="alert-success-custom mt-3">
                        <FaCheckCircle size={18} className="me-2" />
                        Account created successfully! Welcome aboard.
                    </Alert>
                )}

                {submitted && !formValid && (
                    <Alert variant="danger" className="mt-3" style={{ background: 'rgba(255,107,107,0.12)', borderColor: '#ff6b6b', color: '#ff6b6b', borderRadius: '8px' }}>
                        <FaTimesCircle size={18} className="me-2" />
                        Please fix all errors before submitting.
                    </Alert>
                )}
            </Form>
        </div>
    );
};

export default SignupForm;