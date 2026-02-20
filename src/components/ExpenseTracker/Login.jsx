import React, { useState } from 'react';

export const Login = ({ setCurrentView }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Logged In Successfully!');
        setCurrentView('dashboard');
    };

    return (
        <div className="auth-container">
            <div className="bento-box auth-card">
                <div className="auth-header">
                    <h2>Welcome Back</h2>
                    <p>Log into Prime to manage your expenses.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            placeholder="john@example.com"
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
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="auth-actions">
                        <button type="submit" className="btn-primary auth-submit">
                            Log In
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
                    Don't have an account? <span className="auth-link" onClick={() => setCurrentView('signup')}>Sign Up</span>
                </p>
            </div>
        </div>
    );
};
