
import { useState } from 'react'
import { Link } from 'react-router-dom'

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('staynest-bookings')
    return savedBookings ? JSON.parse(savedBookings) : []
  })

  const cancelBooking = (bookingId) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.bookingId !== bookingId
    )

    setBookings(updatedBookings)
    localStorage.setItem('staynest-bookings', JSON.stringify(updatedBookings))
  }

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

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

        {bookings.length === 0 ? (
          <div className="empty-favorites">
            <h2>No bookings yet</h2>
            <p>Your confirmed demo bookings will appear here.</p>
            <Link to="/" className="explore-button">
              Explore stays →
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <article className="my-booking-card" key={booking.bookingId}>
                <img
                  src={booking.property.image}
                  alt={booking.property.title}
                />

                <div className="my-booking-info">
                  <span className="eyebrow">{booking.property.type}</span>
                  <h2>{booking.property.title}</h2>
                  <p>{booking.property.location}</p>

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
                    {booking.guests} guests · {booking.nights} nights
                  </p>

                  <strong className="my-booking-price">
                    ${booking.totalPrice}
                  </strong>

                  <button
                    className="cancel-booking-button"
                    onClick={() => cancelBooking(booking.bookingId)}
                  >
                    Cancel booking
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default MyBookings
