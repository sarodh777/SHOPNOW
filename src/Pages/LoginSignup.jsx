import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CSS/LoginSignup.css';
import { AuthContext } from '../Context/AuthContext';

const LoginSignup = () => {
  const { register, login, currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      const timer = setTimeout(() => navigate('/'), 1200);
      return () => clearTimeout(timer);
    }
  }, [currentUser, navigate]);

  const handleSwitch = (nextMode) => {
    setMode(nextMode);
    setFeedback(null);
    setIsLoading(false);
    setForm((prev) => ({
      name: nextMode === 'signup' ? prev.name : '',
      email: prev.email,
      password: '',
    }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    const action = mode === 'signup' ? register : login;
    const payload =
      mode === 'signup'
        ? form
        : { email: form.email, password: form.password };

    const result = action(payload);
    setIsLoading(false);

    if (result.ok) {
      setFeedback({
        type: 'success',
        message:
          mode === 'signup'
            ? 'Account created successfully! Redirecting...'
            : 'Welcome back! Redirecting...',
      });
    } else {
      setFeedback({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <div className="auth-toggle">
          <button
            type="button"
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => handleSwitch('signup')}
          >
            Sign up
          </button>
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => handleSwitch('login')}
          >
            Login
          </button>
        </div>

        <h1>{mode === 'signup' ? 'Create an account' : 'Welcome back'}</h1>

        <form className="loginsignup-fields" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            inputMode="email"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            required
            minLength={6}
          />

          <button type="submit" disabled={isLoading} aria-label={isLoading ? 'Processing' : mode === 'signup' ? 'Create account' : 'Login'}>
            {isLoading ? 'Please wait...' : mode === 'signup' ? 'Continue' : 'Login'}
          </button>
        </form>

        {mode === 'signup' && (
          <div className="loginsignup-agree">
            <input type="checkbox" required />
            <p>By continuing, I agree to the terms of use & privacy policy.</p>
          </div>
        )}

        {feedback && (
          <p className={`auth-alert ${feedback.type}`}>
            {feedback.message}
          </p>
        )}

        <p className="admin-hint">
          Admin login: <strong>here</strong> / <strong></strong>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;