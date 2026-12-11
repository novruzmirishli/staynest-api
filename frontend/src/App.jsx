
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

function App() {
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
          <a href="#about">About us</a>
        </nav>

        <div className="nav-actions">
          <button className="login-button">Log in</button>
          <button className="signup-button">Sign up</button>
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
                  <input placeholder="Where are you going?" />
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

              <button className="search-button">Search ↗</button>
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
            <button className="category active">All stays</button>
            <button className="category">Apartments</button>
            <button className="category">Villas</button>
            <button className="category">Houses</button>
          </div>

          <div className="property-grid">
            {properties.map((property) => (
              <article className="property-card" key={property.id}>
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <span className="property-type">{property.type}</span>
                  <button className="favorite-button" aria-label="Add to favorites">
                    ♡
                  </button>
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
                    <button className="details-button">Details →</button>
                  </div>
                </div>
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

export default App
