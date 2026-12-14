import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

function MyProperties() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (property) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${property.title}"?`
    )

    if (!confirmed) return

    setActionError('')
    setDeletingId(property.id)

    try {
      await apiRequest(`/api/v1/properties/${property.id}`, {
        method: 'DELETE',
      })

      setProperties((current) =>
        current.filter((item) => item.id !== property.id)
      )
    } catch (err) {
      setActionError(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  useEffect(() => {
    const fetchMyProperties = async () => {
      try {
        const result = await apiRequest('/api/v1/properties/my-properties')
        setProperties(result.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMyProperties()
  }, [])

  return (
    <div className="my-bookings-page">
      <header className="favorites-header">
        <Link to="/" className="favorites-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <Link to="/" className="back-home">
          ← Back to home
        </Link>
      </header>

      <main className="my-bookings-content">
        <span className="eyebrow">HOST DASHBOARD</span>

        <div className="owner-properties-heading">
          <div>
            <h1>My Properties</h1>
            <p className="favorites-subtitle">
              Manage the places you offer to StayNest guests.
            </p>
          </div>

          <Link to="/my-properties/new" className="explore-button">
            + Add Property
          </Link>
        </div>

        {actionError && (
          <div className="empty-favorites">
            <p>{actionError}</p>
          </div>
        )}

        {loading ? (
          <p>Loading your properties...</p>
        ) : error ? (
          <div className="empty-favorites">
            <h2>Unable to load properties</h2>
            <p>{error}</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="empty-favorites">
            <h2>You haven't listed any properties yet</h2>
            <p>
              Add your first property and start welcoming guests.
            </p>
            <Link to="/my-properties/new" className="explore-button">
              Add your first property →
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">
            {properties.map((property) => {
              const image =
                property.image && /^https?:\/\//i.test(property.image)
                  ? property.image
                  : 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900'

              const location =
                property.location ||
                [property.district, property.city]
                  .filter(Boolean)
                  .join(', ') ||
                property.city ||
                'Azerbaijan'

              return (
                <article className="my-booking-card" key={property.id}>
                  <img src={image} alt={property.title} />

                  <div className="my-booking-info">
                    <span className="eyebrow">
                      {property.propertyType || property.type || 'Property'}
                    </span>

                    <h2>{property.title}</h2>
                    <p>{location}</p>

                    <p>
                      {property.guests
                        ? `Up to ${property.guests} guests`
                        : 'Guest capacity not specified'}
                    </p>

                    <strong className="my-booking-price">
                      ${property.price ?? property.pricePerNight} / night
                    </strong>

                    <div className="property-management-actions">
                      <Link
                        to={`/my-properties/${property.id}/edit`}
                        className="explore-button"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        className="property-delete-button"
                        onClick={() => handleDelete(property)}
                        disabled={deletingId === property.id}
                      >
                        {deletingId === property.id
                          ? 'Deleting...'
                          : 'Delete'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default MyProperties
