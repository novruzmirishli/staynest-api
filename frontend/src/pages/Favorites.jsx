
import { Link } from 'react-router-dom'

function Favorites({ properties, favorites, toggleFavorite }) {
  const favoriteProperties = properties.filter((property) =>
    favorites.includes(property.id)
  )

  return (
    <div className="favorites-page">
      <header className="favorites-header">
        <Link to="/" className="favorites-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <Link to="/" className="back-home">
          ← Back to home
        </Link>
      </header>

      <main className="favorites-content">
        <span className="eyebrow">YOUR COLLECTION</span>
        <h1>Your Favorites ♥</h1>
        <p className="favorites-subtitle">
          All the places you've saved in one place.
        </p>

        {favoriteProperties.length === 0 ? (
          <div className="empty-favorites">
            <h2>No favorites yet</h2>
            <p>Explore our stays and save the places you love.</p>
            <Link to="/" className="explore-button">
              Explore stays →
            </Link>
          </div>
        ) : (
          <div className="property-grid">
            {favoriteProperties.map((property) => (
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
                  className="favorite-button favorited"
                  aria-label="Remove from favorites"
                  onClick={() => toggleFavorite(property.id)}
                >
                  ♥
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Favorites
