
import { useState } from 'react'

function ReviewForm({ onSubmit, onCancel }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (rating === 0 || !comment.trim()) {
      return
    }

    onSubmit({
      rating,
      comment: comment.trim(),
    })

    setRating(0)
    setComment('')
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Leave a Review</h3>

      <label>Your Rating</label>

      <div className="review-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={
              star <= (hoverRating || rating)
                ? 'review-star active'
                : 'review-star'
            }
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            aria-label={`Rate ${star} out of 5 stars`}
          >
            ★
          </button>
        ))}
      </div>

      <label htmlFor="review-comment">Your Experience</label>

      <textarea
        id="review-comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Tell us about your stay..."
        rows="5"
        required
        minLength={5}
      />

      <div className="review-form-actions">
        <button type="submit" className="review-submit-button">
          Submit Review
        </button>

        <button
          type="button"
          className="review-cancel-button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default ReviewForm
