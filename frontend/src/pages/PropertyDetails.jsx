
import { Link, useParams } from 'react-router-dom'

function PropertyDetails({ properties }) {
  const { id } = useParams()

  const property = properties.find(
    (item) => item.id === Number(id)
  )

  if (!property) {
    return (
      <div className="details-page">
        <h1>Property not found</h1>
        <Link to="/">Back to home</Link>
      </div>
    )
  }

  return (
    <div className="details-page">
      <header className="details-header">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <Link to="/" className="back-button">
          ← Back to stays
        </Link>
      </header>

      <main className="details-container">
        <span className="eyebrow">{property.type}</span>

        <h1>{property.title}</h1>

        <div className="details-meta">
          <span>★ {property.rating}</span>
          <span>{property.location}</span>
        </div>

        <div className="details-gallery">
          <img src={property.image} alt={property.title} />
        </div>

        <div className="details-layout">
          <section className="details-description">
            <h2>About this stay</h2>

            <p>
              Discover this beautiful {property.type.toLowerCase()} in{' '}
              {property.location}. Enjoy a comfortable stay and explore
              everything this destination has to offer.
            </p>

            <div className="details-amenities">
              <h2>What this place offers</h2>

              <div className="amenities-grid">
                <span>✓ Free Wi-Fi</span>
                <span>✓ Comfortable rooms</span>
                <span>✓ Modern interior</span>
                <span>✓ Great location</span>
                <span>✓ Free parking</span>
                <span>✓ Air conditioning</span>
              </div>
            </div>
          </section>

          <aside className="booking-card">
            <h2>
              ${property.price}
              <span> / night</span>
            </h2>

            <p className="booking-rating">
              ★ {property.rating} · Guest rating
            </p>

            <div className="booking-info">
              <p>LOCATION</p>
              <strong>{property.location}</strong>
            </div>

            <button className="booking-button">
              Book Now
            </button>

            <p className="booking-note">
              You won't be charged yet.
            </p>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default PropertyDetails
