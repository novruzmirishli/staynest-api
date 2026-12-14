import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'
import ReviewForm from '../components/ReviewForm'

function MyBookings({ properties, currentUser }) {
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [processingId, setProcessingId] = useState(null)
  const [activeReviewBooking, setActiveReviewBooking] = useState(null)

  const isOwner = currentUser?.role === 'OWNER'

  const fetchBookings = async () => {
    try {
      const result = await apiRequest('/api/v1/bookings')
      setBookings(result.data || [])
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchReviews = async () => {
    if (isOwner) return

    try {
      const result = await apiRequest('/api/v1/reviews/my')
      setReviews(result.data || [])
    } catch (err) {
      setActionError(err.message)
    }
  }

  useEffect(() => {
    fetchBookings()
    fetchReviews()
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

  const isStayCompleted = (checkOut) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return new Date(`${checkOut}T00:00:00`) < today
  }

  const handleBookingAction = async (bookingId, action) => {
    setProcessingId(bookingId)
    setActionError('')

    try {
      const result = await apiRequest(
        `/api/v1/bookings/${bookingId}/${action}`,
        { method: 'PUT' }
      )

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking.id === bookingId ? result.data : booking
        )
      )
    } catch (err) {
      setActionError(err.message)
    } finally {
      setProcessingId(null)
    }
  }

  const handleReviewSubmit = async (booking, reviewData) => {
    setActionError('')
    setProcessingId(booking.id)

    try {
      await apiRequest('/api/v1/reviews', {
        method: 'POST',
        body: JSON.stringify({
          bookingId: booking.id,
          rating: reviewData.rating,
          comment: reviewData.comment.trim(),
        }),
      })

      await fetchReviews()
      setActiveReviewBooking(null)
    } catch (err) {
      setActionError(err.message)
    } finally {
      setProcessingId(null)
    }
  }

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
        <span className="eyebrow">
          {isOwner ? 'HOST DASHBOARD' : 'YOUR TRIPS'}
        </span>

        <h1>{isOwner ? 'Booking Requests' : 'My Bookings'}</h1>

        <p className="favorites-subtitle">
          {isOwner
            ? 'Review and manage reservations for your properties.'
            : 'Manage your upcoming stays in one place.'}
        </p>

        {loading ? (
          <p>Loading bookings...</p>
        ) : error ? (
          <div className="empty-favorites">
            <h2>Unable to load bookings</h2>
            <p>{error}</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="empty-favorites">
            <h2>
              {isOwner ? 'No booking requests yet' : 'No bookings yet'}
            </h2>

            <p>
              {isOwner
                ? 'Booking requests for your properties will appear here.'
                : 'Your bookings will appear here.'}
            </p>

            <Link to="/" className="explore-button">
              {isOwner ? 'Explore your dashboard →' : 'Explore stays →'}
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">
            {actionError && (
              <div className="empty-favorites">
                <p>{actionError}</p>
              </div>
            )}

            {bookings.map((booking) => {
              const property = properties.find(
                (item) => item.id === booking.propertyId
              )

              const nights = calculateNights(
                booking.checkIn,
                booking.checkOut
              )

              const hasReviewed = reviews.some(
                (review) => review.bookingId === booking.id
              )

              const completed =
                booking.status === 'ACCEPTED' &&
                isStayCompleted(booking.checkOut)

              return (
                <article className="my-booking-card" key={booking.id}>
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
                      {property?.title || `Property #${booking.propertyId}`}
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

                    <p>Booking ID: #{booking.id}</p>

                    <p>
                      Status: <strong>{booking.status}</strong>
                    </p>

                    <strong className="my-booking-price">
                      ${booking.totalPrice}
                    </strong>

                    {isOwner && booking.status === 'PENDING' && (
                      <div className="booking-actions">
                        <button
                          type="button"
                          className="explore-button"
                          disabled={processingId === booking.id}
                          onClick={() =>
                            handleBookingAction(booking.id, 'accept')
                          }
                        >
                          {processingId === booking.id
                            ? 'Processing...'
                            : 'Accept'}
                        </button>

                        <button
                          type="button"
                          disabled={processingId === booking.id}
                          onClick={() =>
                            handleBookingAction(booking.id, 'reject')
                          }
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {!isOwner && completed && (
                      hasReviewed ? (
                        <p className="review-completed-message">
                          ✓ You have already reviewed this stay.
                        </p>
                      ) : (
                        <button
                          type="button"
                          className="review-open-button"
                          onClick={() =>
                            setActiveReviewBooking(
                              activeReviewBooking === booking.id
                                ? null
                                : booking.id
                            )
                          }
                        >
                          {activeReviewBooking === booking.id
                            ? 'Close Review'
                            : 'Leave a Review'}
                        </button>
                      )
                    )}

                    {!isOwner && !completed && (
                      <p className="review-pending-message">
                        {booking.status === 'ACCEPTED'
                          ? 'You can review this stay after check-out.'
                          : 'You can review this stay after it is accepted and completed.'}
                      </p>
                    )}

                    {activeReviewBooking === booking.id && (
                      <ReviewForm
                        onSubmit={(reviewData) =>
                          handleReviewSubmit(booking, reviewData)
                        }
                        onCancel={() => setActiveReviewBooking(null)}
                      />
                    )}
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
