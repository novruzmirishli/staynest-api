
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const savedUser = localStorage.getItem('staynest-user')

    if (!savedUser) {
      setError('Account not found. Please sign up first.')
      return
    }

    const user = JSON.parse(savedUser)

    if (
      user.email.toLowerCase() !== email.trim().toLowerCase() ||
      user.password !== password
    ) {
      setError('Incorrect email or password.')
      return
    }

    onLogin({
      name: user.name,
      email: user.email,
    })

    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <h1>Welcome back!</h1>
        <p className="auth-subtitle">
          Log in to continue your journey.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit">
            Log in
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
