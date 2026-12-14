import { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import PropertyDetails from './pages/PropertyDetails'
import Favorites from './pages/Favorites'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookings from './pages/MyBookings'
import MyProperties from './pages/MyProperties'
import AddProperty from './pages/AddProperty'
import EditProperty from './pages/EditProperty'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import AIAssistant from './pages/AIAssistant'
import { getUserFromToken, getProperties } from './api'
import './App.css'

function HomePage({
  properties,
  propertiesLoading,
  propertiesError,
  favorites,
  toggleFavorite,
  currentUser,
  onLogout,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All stays')
  const [locationQuery, setLocationQuery] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [guestCount, setGuestCount] = useState('')

  const categories = ['All stays', 'Apartments', 'Villas', 'Houses']

  const filteredProperties = properties.filter((property) => {
    const matchesCategory =
      selectedCategory === 'All stays' ||
      property.type === selectedCategory.slice(0, -1)

    const searchText = searchQuery.toLowerCase()
    const matchesLocation =
      property.location.toLowerCase().includes(searchText) ||
      property.title.toLowerCase().includes(searchText) ||
      (property.city || '').toLowerCase().includes(searchText) ||
      (property.district || '').toLowerCase().includes(searchText)

    const price = Number(property.price || 0)
    const matchesMinPrice = minPrice === '' || price >= Number(minPrice)
    const matchesMaxPrice = maxPrice === '' || price <= Number(maxPrice)
    const matchesGuests =
      guestCount === '' || Number(property.guests || 0) >= Number(guestCount)

    return matchesCategory && matchesLocation &&
      matchesMinPrice && matchesMaxPrice && matchesGuests
  })

  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">S</span>
          StayNest
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#properties">Explore stays</a>

          {currentUser?.role === 'OWNER' ? (
            <>
              <Link to="/my-properties">My Properties</Link>
              <Link to="/my-bookings">Booking Requests</Link>
            </>
          ) : (
            <>
              <Link to="/favorites">Favorites ♥</Link>
              <Link to="/my-bookings">My Bookings</Link>
            </>
          )}

          <a href="#about">About us</a>
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <>
              <Link to="/ai-assistant" className="login-button">AI Assistant</Link>
              <Link to="/profile" className="user-greeting">
                Hi, {currentUser.name}
              </Link>
              <button className="login-button" onClick={onLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-button">
                Log in
              </Link>
              <Link to="/signup" className="signup-button">
                Sign up
              </Link>
            </>
          )}
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="eyebrow">YOUR NEXT GETAWAY STARTS HERE</span>

            <h1>
              Find your place
              <br />
              <span>away from home.</span>
            </h1>

            <p>
              Discover beautiful places to stay, create unforgettable
              memories, and experience Azerbaijan your way.
            </p>

            <div className="search-box">
              <div className="search-field">
                <span className="field-icon">⌖</span>
                <div>
                  <label>Location</label>
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setSearchQuery(locationQuery.trim())
                      }
                    }}
                  />
                </div>
              </div>

              <div className="search-divider"></div>

              <div className="search-field">
                <span className="field-icon">▦</span>
                <div>
                  <label>Check in</label>
                  <input type="date" />
                </div>
              </div>

              <div className="search-divider"></div>

              <div className="search-field">
                <span className="field-icon">♙</span>
                <div>
                  <label>Guests</label>
                  <input type="number" min="1" placeholder="Add guests" />
                </div>
              </div>

              <button
                className="search-button"
                onClick={() => setSearchQuery(locationQuery.trim())}
              >
                Search ↗
              </button>
            </div>

            <div className="hero-note">
              <span>✓</span> Find stays that match your style and budget
            </div>
          </div>
        </section>

        <section className="properties-section" id="properties">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Explore popular stays</h2>
              <p>Find your perfect place for your next adventure.</p>
            </div>

            <a href="#properties" className="view-all">
              View all stays →
            </a>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={`category ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="property-filters">
            <label>
              Min price ($/night)
              <input
                type="number"
                min="0"
                placeholder="Any"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </label>
            <label>
              Max price ($/night)
              <input
                type="number"
                min="0"
                placeholder="Any"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </label>
            <label>
              Minimum guests
              <input
                type="number"
                min="1"
                placeholder="Any"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
              />
            </label>
            <button
              type="button"
              className="category"
              onClick={() => {
                setMinPrice('')
                setMaxPrice('')
                setGuestCount('')
                setSearchQuery('')
                setLocationQuery('')
                setSelectedCategory('All stays')
              }}
            >
              Clear filters
            </button>
          </div>

          {propertiesLoading ? (
            <p>Loading properties...</p>
          ) : propertiesError ? (
            <p>{propertiesError}</p>
          ) : filteredProperties.length === 0 ? (
            <p>No properties found.</p>
          ) : (
            <div className="property-grid">
              {filteredProperties.map((property) => (
                <article className="property-card" key={property.id}>
                  <Link
                    to={`/properties/${property.id}`}
                    className="property-card-link"
                  >
                    <div className="property-image">
                      <img src={property.image} alt={property.title} />
                      <span className="property-type">{property.type}</span>
                    </div>

                    <div className="property-info">
                      <div className="property-top">
                        <h3>{property.title}</h3>
                        {property.rating && (
                          <span className="rating">
                            ★ {property.rating}
                          </span>
                        )}
                      </div>

                      <p className="property-location">
                        {property.location}
                      </p>

                      <div className="property-bottom">
                        <p>
                          <strong>${property.price}</strong>
                          <span> / night</span>
                        </p>
                        <span className="details-button">
                          View details →
                        </span>
                      </div>
                    </div>
                  </Link>

                  <button
                    className={`favorite-button ${
                      favorites.includes(property.id) ? 'favorited' : ''
                    }`}
                    aria-label="Toggle favorite"
                    aria-pressed={favorites.includes(property.id)}
                    onClick={() => toggleFavorite(property.id)}
                  >
                    {favorites.includes(property.id) ? '♥' : '♡'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="cta-section" id="about">
          <div>
            <span className="eyebrow">HAVE A PROPERTY?</span>
            <h2>Become a StayNest host.</h2>
            <p>Share your space and welcome guests from around the world.</p>
          </div>
          <Link to="/signup?role=OWNER" className="cta-button">
            Become a host →
          </Link>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-icon">S</span>
          StayNest
        </a>
        <p>Find your place. Feel at home.</p>
        <span>© 2026 StayNest. All rights reserved.</span>
      </footer>
    </div>
  )
}

function ProtectedRoute({ currentUser, children }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  return children
}

function OwnerRoute({ currentUser, children }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (currentUser.role !== 'OWNER') {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const [properties, setProperties] = useState([])
  const [propertiesLoading, setPropertiesLoading] = useState(true)
  const [propertiesError, setPropertiesError] = useState('')

  useEffect(() => {
    getProperties()
      .then(setProperties)
      .catch((error) => setPropertiesError(error.message))
      .finally(() => setPropertiesLoading(false))
  }, [])

  const [currentUser, setCurrentUser] = useState(() => {
    const token = localStorage.getItem('staynest-token')

    if (!token) {
      localStorage.removeItem('staynest-current-user')
      return null
    }

    try {
      const decodedUser = getUserFromToken(token)

      const payload = JSON.parse(
        atob(
          token.split('.')[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/')
        )
      )

      if (!payload.exp || payload.exp * 1000 <= Date.now()) {
        throw new Error('Token expired')
      }

      const savedUser = JSON.parse(
        localStorage.getItem('staynest-current-user') || 'null'
      )

      return {
        ...decodedUser,
        ...savedUser,
        id: decodedUser.id,
        email: decodedUser.email,
        role: decodedUser.role,
      }
    } catch {
      localStorage.removeItem('staynest-token')
      localStorage.removeItem('staynest-current-user')
      return null
    }
  })

  const handleLogin = (user) => {
    localStorage.setItem('staynest-current-user', JSON.stringify(user))
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('staynest-token')
    localStorage.removeItem('staynest-current-user')
    setCurrentUser(null)
  }

  const handleUpdateUser = (user) => {
    localStorage.setItem(
      'staynest-current-user',
      JSON.stringify(user)
    )
    setCurrentUser(user)
  }

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('staynest-favorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  })

  const toggleFavorite = (propertyId) => {
    setFavorites((currentFavorites) => {
      const updatedFavorites = currentFavorites.includes(propertyId)
        ? currentFavorites.filter((id) => id !== propertyId)
        : [...currentFavorites, propertyId]

      localStorage.setItem(
        'staynest-favorites',
        JSON.stringify(updatedFavorites)
      )

      return updatedFavorites
    })
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            properties={properties}
            propertiesLoading={propertiesLoading}
            propertiesError={propertiesError}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            currentUser={currentUser}
            onLogout={handleLogout}
          />
        }
      />

      <Route
        path="/favorites"
        element={
          <Favorites
            properties={properties}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        }
      />

      <Route
        path="/properties/:id"
        element={<PropertyDetails properties={properties} />}
      />

      <Route
        path="/booking-confirmation"
        element={<BookingConfirmation />}
      />

      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute currentUser={currentUser}>
            <MyBookings
              properties={properties}
              currentUser={currentUser}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-properties/:id/edit"
        element={
          <OwnerRoute currentUser={currentUser}>
            <EditProperty />
          </OwnerRoute>
        }
      />

      <Route
        path="/my-properties/new"
        element={
          <OwnerRoute currentUser={currentUser}>
            <AddProperty />
          </OwnerRoute>
        }
      />

      <Route
        path="/my-properties"
        element={
          <OwnerRoute currentUser={currentUser}>
            <MyProperties />
          </OwnerRoute>
        }
      />

      <Route
        path="/login"
        element={<Login onLogin={handleLogin} />}
      />

      <Route
        path="/signup"
        element={<SignUp onLogin={handleLogin} />}
      />

      <Route
        path="/ai-assistant"
        element={
          <ProtectedRoute currentUser={currentUser}>
            <AIAssistant />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute currentUser={currentUser}>
            <Profile
              currentUser={currentUser}
              onUpdateUser={handleUpdateUser}
              onLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
