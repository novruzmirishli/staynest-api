package com.staynest.api.service;

import com.staynest.api.model.Booking;
import com.staynest.api.model.Review;
import com.staynest.api.repository.BookingRepository;
import com.staynest.api.repository.PropertyRepository;
import com.staynest.api.repository.ReviewRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookingRepository bookingRepository;
    private final PropertyRepository propertyRepository;

    public ReviewService(ReviewRepository reviewRepository,
                         BookingRepository bookingRepository,
                         PropertyRepository propertyRepository) {
        this.reviewRepository = reviewRepository;
        this.bookingRepository = bookingRepository;
        this.propertyRepository = propertyRepository;
    }

    public Review createReview(Long bookingId, String customerId,
                               String role, Integer rating, String comment) {

        if (!"CUSTOMER".equals(role)) {
            throw new AccessDeniedException("Only customers can submit reviews");
        }

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        if (!booking.getCustomerId().equals(customerId)) {
            throw new AccessDeniedException("You can only review your own bookings");
        }

        if (!"ACCEPTED".equals(booking.getStatus())) {
            throw new IllegalArgumentException("Only accepted bookings can be reviewed");
        }

        if (!booking.getCheckOut().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("You can review after your checkout date");
        }

        if (reviewRepository.existsByBookingId(bookingId)) {
            throw new IllegalArgumentException("This booking has already been reviewed");
        }

        Review review = new Review();
        review.setBookingId(bookingId);
        review.setPropertyId(booking.getPropertyId());
        review.setCustomerId(customerId);
        review.setRating(rating);
        review.setComment(comment.trim());

        return reviewRepository.save(review);
    }

    public List<Review> getReviewsForProperty(Long propertyId) {
        if (!propertyRepository.existsById(propertyId)) {
            throw new IllegalArgumentException("Property not found");
        }

        return reviewRepository.findByPropertyIdOrderByCreatedAtDesc(propertyId);
    }

    public List<Review> getReviewsForCustomer(String customerId) {
        return reviewRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }
}
