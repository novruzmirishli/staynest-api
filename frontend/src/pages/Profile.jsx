
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Profile({ currentUser, onUpdateUser, onLogout }) {
  const [name, setName] = useState(currentUser?.name || '')
  const [email, setEmail] = useState(currentUser?.email || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (!name.trim() || !email.trim()) {
      setError('Please fill in all fields.')
      return
    }

    const savedUser = JSON.parse(
      localStorage.getItem('staynest-current-user') || 'null'
    )

    if (!savedUser) {
      setError('User account not found.')
      return
    }

    const updatedAccount = {
      ...savedUser,
      name: name.trim(),
      email: email.trim(),
    }

    localStorage.setItem('staynest-current-user', JSON.stringify(updatedAccount))

    onUpdateUser({
      name: updatedAccount.name,
      email: updatedAccount.email,
    })

    setMessage('Your profile has been updated successfully!')
  }

  return (
    <div className="profile-page">
      <header className="favorites-header">
        <Link to="/" className="favorites-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <Link to="/" className="back-home">
          ← Back to home
        </Link>
      </header>

      <main className="profile-content">
        <span className="eyebrow">YOUR ACCOUNT</span>
        <h1>My Profile</h1>
        <p className="favorites-subtitle">
          Manage your personal information.
        </p>

        <section className="profile-card">
          <div className="profile-avatar">
            {name.charAt(0).toUpperCase() || 'U'}
          </div>

          <h2>{currentUser?.name}</h2>
          <p>{currentUser?.email}</p>

          <div className="profile-divider" />

          <h3>Personal information</h3>

          <form className="profile-form" onSubmit={handleSubmit}>
            <label htmlFor="profile-name">Full name</label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="profile-email">Email address</label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}
            {message && <p className="profile-success">{message}</p>}

            <button type="submit" className="auth-submit">
              Save changes
            </button>
          </form>

          <div className="profile-actions">
            <Link to="/my-bookings" className="profile-bookings-link">
              View my bookings →
            </Link>

            <button className="profile-logout" onClick={onLogout}>
              Log out
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Profile
