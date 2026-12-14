
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function PropertyDetails({ properties }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const property = properties.find(
    (item) => item.id === Number(id)
  )

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [bookingMessage, setBookingMessage] = useState('')

  const [reviews] = useState(() => {
    return JSON.parse(localStorage.getItem('staynest-reviews') || '[]')
  })

  const propertyReviews = reviews.filter(
    (review) => review.propertyId === Number(id)
  )

  const averageRating =
    propertyReviews.length > 0
      ? (
          propertyReviews.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / propertyReviews.length
        ).toFixed(1)
      : property?.rating

  const today = new Date().toLocaleDateString('en-CA')

  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(`${checkOut}T00:00:00`) -
            new Date(`${checkIn}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      : 0

  const totalPrice = nights > 0 ? nights * property?.price : 0

  const handleCheckInChange = (value) => {
    setCheckIn(value)
    setBookingMessage('')

    if (checkOut && value >= checkOut) {
      setCheckOut('')
    }
  }

  const handleBooking = () => {
    const booking = {
      bookingId: Date.now(),
      property: {
        id: property.id,
        title: property.title,
        location: property.location,
        price: property.price,
        rating: property.rating,
        type: property.type,
        image: property.image,
      },
      checkIn,
      checkOut,
      guests,
      nights,
      totalPrice,
    }

    const savedBookings = JSON.parse(
      localStorage.getItem('staynest-bookings') || '[]'
    )

    const updatedBookings = [...savedBookings, booking]

    localStorage.setItem(
      'staynest-bookings',
      JSON.stringify(updatedBookings)
    )

    localStorage.setItem('staynest-booking', JSON.stringify(booking))

    navigate('/booking-confirmation')
  }

  const formatReviewDate = (date) =>
    new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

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
          <span>★ {averageRating}</span>
          {propertyReviews.length > 0 && (
            <span>
              ({propertyReviews.length}{' '}
              {propertyReviews.length === 1 ? 'review' : 'reviews'})
            </span>
          )}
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
              ★ {averageRating} · Guest rating
            </p>

            <div className="booking-info">
              <p>LOCATION</p>
              <strong>{property.location}</strong>
            </div>

            <div className="booking-field">
              <label htmlFor="checkin">CHECK-IN</label>
              <input
                id="checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="checkout">CHECK-OUT</label>
              <input
                id="checkout"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value)
                  setBookingMessage('')
                }}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="guests">GUESTS</label>
              <select
                id="guests"
                value={guests}
                onChange={(e) => {
                  setGuests(Number(e.target.value))
                  setBookingMessage('')
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </div>

            {nights > 0 && (
              <div className="booking-summary">
                <p>
                  ${property.price} × {nights} nights
                </p>
                <div>
                  <strong>Total price</strong>
                  <strong>${totalPrice}</strong>
                </div>
              </div>
            )}

            <button
              className="booking-button"
              disabled={!checkIn || !checkOut || nights <= 0}
              onClick={handleBooking}
            >
              Book Now
            </button>

            {bookingMessage && (
              <p className="booking-success">{bookingMessage}</p>
            )}

            <p className="booking-note">
              You won't be charged yet.
            </p>
          </aside>
        </div>

        {/* Reviews Section */}
        <section className="reviews-section">
          <div className="reviews-heading">
            <div>
              <span className="eyebrow">GUEST FEEDBACK</span>
              <h2>Reviews & Ratings</h2>
            </div>

            <div className="reviews-average">
              <strong>★ {averageRating}</strong>
              <span>
                {propertyReviews.length}{' '}
                {propertyReviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>

          {propertyReviews.length === 0 ? (
            <div className="no-reviews">
              <h3>No reviews yet</h3>
              <p>Be the first guest to share your experience!</p>
            </div>
          ) : (
            <div className="reviews-list">
              {propertyReviews
                .slice()
                .sort(
                  (a, b) => new Date(b.date) - new Date(a.date)
                )
                .map((review) => (
                  <article
                    className="review-card"
                    key={review.reviewId}
                  >
                    <div className="review-card-header">
                      <div>
                        <h3>{review.author}</h3>
                        <span className="review-date">
                          {formatReviewDate(review.date)}
                        </span>
                      </div>

                      <span className="review-card-rating">
                        {'★'.repeat(review.rating)}
                        <span>{'☆'.repeat(5 - review.rating)}</span>
                      </span>
                    </div>

                    <p>{review.comment}</p>
                  </article>
                ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default PropertyDetails
