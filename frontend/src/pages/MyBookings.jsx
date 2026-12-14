
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ReviewForm from '../components/ReviewForm'

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('staynest-bookings')
    return savedBookings ? JSON.parse(savedBookings) : []
  })

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('staynest-reviews')
    return savedReviews ? JSON.parse(savedReviews) : []
  })

  const [activeReviewBooking, setActiveReviewBooking] = useState(null)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const isStayCompleted = (checkOut) => {
    const checkoutDate = new Date(`${checkOut}T00:00:00`)
    return checkoutDate < today
  }

  const cancelBooking = (bookingId) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.bookingId !== bookingId
    )

    setBookings(updatedBookings)
    localStorage.setItem('staynest-bookings', JSON.stringify(updatedBookings))
  }

  const handleReviewSubmit = (booking, reviewData) => {
    const alreadyReviewed = reviews.some(
      (review) => review.bookingId === booking.bookingId
    )

    if (alreadyReviewed || !isStayCompleted(booking.checkOut)) {
      return
    }

    const currentUser = JSON.parse(
      localStorage.getItem('staynest-current-user') || '{}'
    )

    const newReview = {
      reviewId: Date.now(),
      bookingId: booking.bookingId,
      propertyId: booking.property.id,
      propertyTitle: booking.property.title,
      author: currentUser.name || 'Guest',
      rating: reviewData.rating,
      comment: reviewData.comment,
      date: new Date().toISOString(),
    }

    const updatedReviews = [...reviews, newReview]

    setReviews(updatedReviews)
    localStorage.setItem('staynest-reviews', JSON.stringify(updatedReviews))
    setActiveReviewBooking(null)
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
            {bookings.map((booking) => {
              const hasReviewed = reviews.some(
                (review) => review.bookingId === booking.bookingId
              )

              const completed = isStayCompleted(booking.checkOut)

              return (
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

                    {completed ? (
                      hasReviewed ? (
                        <p className="review-completed-message">
                          ✓ You have already reviewed this stay.
                        </p>
                      ) : (
                        <button
                          className="review-open-button"
                          onClick={() =>
                            setActiveReviewBooking(
                              activeReviewBooking === booking.bookingId
                                ? null
                                : booking.bookingId
                            )
                          }
                        >
                          {activeReviewBooking === booking.bookingId
                            ? 'Close Review'
                            : 'Leave a Review'}
                        </button>
                      )
                    ) : (
                      <p className="review-pending-message">
                        You can review this stay after check-out.
                      </p>
                    )}

                    {activeReviewBooking === booking.bookingId && (
                      <ReviewForm
                        onSubmit={(reviewData) =>
                          handleReviewSubmit(booking, reviewData)
                        }
                        onCancel={() => setActiveReviewBooking(null)}
                      />
                    )}

                    {!completed && (
                      <button
                        className="cancel-booking-button"
                        onClick={() => cancelBooking(booking.bookingId)}
                      >
                        Cancel booking
                      </button>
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
