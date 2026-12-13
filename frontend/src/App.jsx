
import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import PropertyDetails from './pages/PropertyDetails'
import Favorites from './pages/Favorites'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookings from './pages/MyBookings'
import Login from './pages/Login'
import SignUp from './pages/SignUp' 
import Profile from './pages/Profile'
import './App.css'

const properties = [
  {
    id: 1,
    title: 'Modern apartment in Baku',
    location: 'Baku, Azerbaijan',
    price: 85,
    rating: 4.95,
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900'
  },
  {
    id: 2,
    title: 'Luxury villa with swimming pool',
    location: 'Gabala, Azerbaijan',
    price: 180,
    rating: 4.98,
    type: 'Villa',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900'
  },
  {
    id: 3,
    title: 'Cozy mountain house',
    location: 'Sheki, Azerbaijan',
    price: 110,
    rating: 4.89,
    type: 'House',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900'
  },
  {
    id: 4,
    title: 'Elegant city apartment',
    location: 'Baku, Azerbaijan',
    price: 95,
    rating: 4.92,
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900'
  },
  {
    id: 5,
    title: 'Private villa surrounded by nature',
    location: 'Gabala, Azerbaijan',
    price: 220,
    rating: 4.97,
    type: 'Villa',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900'
  },
  {
    id: 6,
    title: 'Minimalist modern home',
    location: 'Shamakhi, Azerbaijan',
    price: 130,
    rating: 4.88,
    type: 'House',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900'
  }
]

function HomePage({ favorites, toggleFavorite, currentUser, onLogout }) { 
  const [selectedCategory, setSelectedCategory] = useState('All stays')
  const [locationQuery, setLocationQuery] = useState('')
const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All stays', 'Apartments', 'Villas', 'Houses']

  const filteredProperties = properties.filter((property) => {
  const matchesCategory =
    selectedCategory === 'All stays' ||
    property.type === selectedCategory.slice(0, -1)

  const matchesLocation =
    property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    property.title.toLowerCase().includes(searchQuery.toLowerCase())

  return matchesCategory && matchesLocation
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
  <Link to="/favorites">Favorites ♥</Link>
  <Link to="/my-bookings">My Bookings</Link>
  <a href="#about">About us</a>
</nav>

        <div className="nav-actions">
  {currentUser ? (
    <>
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

          <div className="property-grid">
            {filteredProperties.map((property) => (
              <article className="property-card" key={property.id}>
  <Link to={`/properties/${property.id}`} className="property-card-link">
    <div className="property-image">
      <img src={property.image} alt={property.title} />
      <span className="property-type">{property.type}</span>
    </div>

    <div className="property-info">
      <div className="property-top">
        <h3>{property.title}</h3>
        <span className="rating">★ {property.rating}</span>
      </div>

      <p className="property-location">{property.location}</p>

      <div className="property-bottom">
        <p>
          <strong>${property.price}</strong>
          <span> / night</span>
        </p>
        <span className="details-button">View details →</span>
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
        </section>

        <section className="cta-section" id="about">
          <div>
            <span className="eyebrow">HAVE A PROPERTY?</span>
            <h2>Become a StayNest host.</h2>
            <p>Share your space and welcome guests from around the world.</p>
          </div>
          <button className="cta-button">Become a host →</button>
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
function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('staynest-current-user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const handleLogin = (user) => {
    localStorage.setItem('staynest-current-user', JSON.stringify(user))
    setCurrentUser(user)
  }

  const handleLogout = () => {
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
      <MyBookings />
    </ProtectedRoute>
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

