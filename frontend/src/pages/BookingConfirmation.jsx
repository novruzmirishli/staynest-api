import { Link, useNavigate } from 'react-router-dom'

function BookingConfirmation() {
  const navigate = useNavigate()

  const savedBooking = localStorage.getItem('staynest-booking')
  const booking = savedBooking ? JSON.parse(savedBooking) : null

  if (!booking) {
    return (
      <div className="confirmation-page">
        <h1>No booking found</h1>
        <p>You haven't made a booking yet.</p>
        <Link to="/">Explore stays</Link>
      </div>
    )
  }

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  return (
    <div className="confirmation-page">
      <header className="details-header">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <Link to="/" className="back-button">
          Back to home
        </Link>
      </header>

      <main className="confirmation-container">
        <div className="confirmation-success-icon">✓</div>

        <span className="eyebrow">BOOKING RECEIVED</span>
        <h1>Your booking request was submitted!</h1>

        <p className="confirmation-subtitle">
          Your booking has been saved successfully. The property owner
          still needs to approve your request.
        </p>

        <section className="confirmation-card">
          <img
            src={booking.property.image}
            alt={booking.property.title}
          />

          <div className="confirmation-property">
            <span className="eyebrow">
              {booking.property.type}
            </span>

            <h2>{booking.property.title}</h2>
            <p>{booking.property.location}</p>

            {booking.property.rating != null && (
              <p>★ {booking.property.rating}</p>
            )}
          </div>

          <div className="confirmation-divider" />

          <div className="confirmation-details-grid">
            <div>
              <span>BOOKING ID</span>
              <strong>#{booking.bookingId}</strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong>{booking.status || 'PENDING'}</strong>
            </div>

            <div>
              <span>CHECK-IN</span>
              <strong>{formatDate(booking.checkIn)}</strong>
            </div>

            <div>
              <span>CHECK-OUT</span>
              <strong>{formatDate(booking.checkOut)}</strong>
            </div>

            <div>
              <span>GUESTS</span>
              <strong>
                {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
              </strong>
            </div>

            <div>
              <span>DURATION</span>
              <strong>
                {booking.nights} {booking.nights === 1 ? 'night' : 'nights'}
              </strong>
            </div>
          </div>

          <div className="confirmation-total">
            <span>Total price</span>
            <strong>${booking.totalPrice}</strong>
          </div>
        </section>

        <button
          className="booking-button confirmation-home-button"
          onClick={() => navigate('/')}
        >
          Back to home
        </button>
      </main>
    </div>
  )
}

export default BookingConfirmation
