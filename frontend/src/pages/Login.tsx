import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

   const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Please enter your email and password.')
      return
    }

    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const json = await response.json()

      if (!response.ok) {
        setError(json.error || 'Login failed. Please try again.')
        return
      }

      localStorage.setItem('token', json.token)
      localStorage.setItem('user', JSON.stringify(json.user))
      navigate('/dashboard')
    } catch {
      setError('Could not reach the server. Is the backend running?')
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>DevReview AI Portal</h2>
        <p className="login-subtitle">
          Sign in to access your projects and reviews.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Work Email</label>
          <input
            id="email"
            type="email"
            placeholder="dev@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-btn">
            Sign In to Dashboard
          </button>
        </form>

        <div className="login-divider">or continue with</div>

        <button type="button" className="github-btn">
          Continue with GitHub
        </button>
      </div>
    </div>
  );
}

export default Login;
