import React, { useState } from 'react';

export const SignUp = ({ setCurrentView }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app this would send to an API.
        // For our UI demo, we will just return to dashboard.
        alert('Account Created Successfully!');
        setCurrentView('dashboard');
    };

    return (
        <div className="auth-container">
            <div className="bento-box auth-card">
                <div className="auth-header">
                    <h2>Create an Account</h2>
                    <p>Join Prime to master your finances.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            className="form-input"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-input"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            className="form-input"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="auth-actions">
                        <button type="submit" className="btn-primary auth-submit">
                            Get Started
                        </button>

                        <button
                            type="button"
                            className="btn-secondary auth-back"
                            onClick={() => setCurrentView('dashboard')}
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </form>

                <p className="auth-footer">
                    Already have an account? <span className="auth-link">Log In</span>
                </p>
            </div>
        </div>
    );
};
