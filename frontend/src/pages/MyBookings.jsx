import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

function MyBookings({ properties }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const result = await apiRequest('/api/v1/bookings')
        setBookings(result.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  const calculateNights = (checkIn, checkOut) =>
    Math.round(
      (new Date(`${checkOut}T00:00:00`) -
        new Date(`${checkIn}T00:00:00`)) /
        (1000 * 60 * 60 * 24)
    )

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
        <span className="eyebrow">YOUR TRIPS</span>
        <h1>My Bookings</h1>

        <p className="favorites-subtitle">
          Manage your upcoming stays in one place.
        </p>

        {loading ? (
          <p>Loading your bookings...</p>
        ) : error ? (
          <div className="empty-favorites">
            <h2>Unable to load bookings</h2>
            <p>{error}</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="empty-favorites">
            <h2>No bookings yet</h2>
            <p>Your bookings will appear here.</p>
            <Link to="/" className="explore-button">
              Explore stays →
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => {
              const property = properties.find(
                (item) => item.id === booking.propertyId
              )

              const nights = calculateNights(
                booking.checkIn,
                booking.checkOut
              )

              return (
                <article
                  className="my-booking-card"
                  key={booking.id}
                >
                  <img
                    src={
                      property?.image ||
                      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900'
                    }
                    alt={property?.title || 'Booked property'}
                  />

                  <div className="my-booking-info">
                    <span className="eyebrow">
                      {property?.type || 'Property'}
                    </span>

                    <h2>
                      {property?.title ||
                        `Property #${booking.propertyId}`}
                    </h2>

                    <p>{property?.location || 'Azerbaijan'}</p>

                    <div className="my-booking-dates">
                      <div>
                        <span>CHECK-IN</span>
                        <strong>{formatDate(booking.checkIn)}</strong>
                      </div>

                      <div>
                        <span>CHECK-OUT</span>
                        <strong>{formatDate(booking.checkOut)}</strong>
                      </div>
                    </div>

                    <p className="my-booking-guests">
                      {nights} {nights === 1 ? 'night' : 'nights'}
                    </p>

                    <p>
                      Booking ID: #{booking.id}
                    </p>

                    <p>
                      Status: <strong>{booking.status}</strong>
                    </p>

                    <strong className="my-booking-price">
                      ${booking.totalPrice}
                    </strong>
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

export default MyBookings
