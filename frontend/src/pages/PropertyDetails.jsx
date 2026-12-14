import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest } from '../api'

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
  const [isBooking, setIsBooking] = useState(false)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const result = await apiRequest(
          `/api/v1/reviews/property/${id}`
        )
        setReviews(Array.isArray(result.data) ? result.data : [])
      } catch (error) {
        console.error('Could not load property reviews:', error)
      }
    }

    fetchReviews()
  }, [id])

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : property?.rating

  const formatReviewDate = (date) =>
    date
      ? new Date(date).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : ''

  const today = new Date().toLocaleDateString('en-CA')

  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(`${checkOut}T00:00:00`) -
            new Date(`${checkIn}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      : 0

  const handleCheckInChange = (value) => {
    setCheckIn(value)
    setBookingMessage('')

    if (checkOut && value >= checkOut) {
      setCheckOut('')
    }
  }

  const handleBooking = async () => {
    if (!property || !checkIn || !checkOut || nights <= 0) {
      setBookingMessage('Please select valid check-in and check-out dates.')
      return
    }

    setIsBooking(true)
    setBookingMessage('')

    try {
      const result = await apiRequest('/api/v1/bookings', {
        method: 'POST',
        body: JSON.stringify({
          propertyId: property.id,
          checkIn,
          checkOut,
        }),
      })

      const savedBooking = result.data

      const booking = {
        bookingId: savedBooking.id,
        status: savedBooking.status,
        property: {
          id: property.id,
          title: property.title,
          location: property.location,
          price: property.price,
          type: property.type,
          image: property.image,
          rating: property.rating,
        },
        checkIn: savedBooking.checkIn,
        checkOut: savedBooking.checkOut,
        guests,
        nights,
        totalPrice: savedBooking.totalPrice,
      }

      localStorage.setItem(
        'staynest-booking',
        JSON.stringify(booking)
      )

      navigate('/booking-confirmation')
    } catch (error) {
      setBookingMessage(error.message)
    } finally {
      setIsBooking(false)
    }
  }

  if (!property) {
    return (
      <div className="details-page">
        <h1>Property not found</h1>
        <Link to="/">Back to home</Link>
      </div>
    )
  }

  const amenities = property.amenities || []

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
          {averageRating != null && (
            <span>★ {averageRating}</span>
          )}
          {reviews.length > 0 && (
            <span>
              ({reviews.length}{' '}
              {reviews.length === 1 ? 'review' : 'reviews'})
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
              {property.description ||
                `Discover this ${property.type.toLowerCase()} in ${property.location}.`}
            </p>

            <div className="details-amenities">
              <h2>What this place offers</h2>

              <div className="amenities-grid">
                {amenities.length > 0 ? (
                  amenities.map((amenity) => (
                    <span key={amenity}>✓ {amenity}</span>
                  ))
                ) : (
                  <span>No amenities listed yet.</span>
                )}
              </div>
            </div>

            {property.rooms != null && (
              <p>Rooms: {property.rooms}</p>
            )}

            {property.area != null && (
              <p>Area: {property.area} m²</p>
            )}

            {property.guests != null && (
              <p>Maximum guests: {property.guests}</p>
            )}
          </section>

          <aside className="booking-card">
            <h2>
              ${property.price}
              <span> / night</span>
            </h2>

            {averageRating != null && (
              <p className="booking-rating">
                ★ {averageRating} · Guest rating
              </p>
            )}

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
                onChange={(e) =>
                  handleCheckInChange(e.target.value)
                }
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
                  <strong>${property.price * nights}</strong>
                </div>
              </div>
            )}

            <button
              className="booking-button"
              disabled={
                !checkIn ||
                !checkOut ||
                nights <= 0 ||
                isBooking
              }
              onClick={handleBooking}
            >
              {isBooking ? 'Processing...' : 'Book Now'}
            </button>

            {bookingMessage && (
              <p role="alert" className="booking-error">
                {bookingMessage}
              </p>
            )}

            <p className="booking-note">
              You won't be charged yet.
            </p>
          </aside>
        </div>

        <section className="reviews-section">
          <div className="reviews-heading">
            <div>
              <span className="eyebrow">GUEST FEEDBACK</span>
              <h2>Reviews & Ratings</h2>
            </div>

            <div className="reviews-average">
              <strong>
                {averageRating != null ? `★ ${averageRating}` : 'No rating'}
              </strong>
              <span>
                {reviews.length}{' '}
                {reviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>

          {reviews.length === 0 ? (
            <div className="no-reviews">
              <h3>No reviews yet</h3>
              <p>Be the first guest to share your experience!</p>
            </div>
          ) : (
            <div className="reviews-list">
              {reviews.map((review) => (
                <article className="review-card" key={review.id}>
                  <div className="review-card-header">
                    <div>
                      <h3>Guest</h3>
                      <span className="review-date">
                        {formatReviewDate(review.createdAt)}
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
