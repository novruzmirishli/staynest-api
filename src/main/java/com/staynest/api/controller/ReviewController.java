package com.staynest.api.controller;

import com.staynest.api.dto.ReviewRequest;
import com.staynest.api.model.Review;
import com.staynest.api.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping
    public ResponseEntity<?> createReview(
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        Review review = reviewService.createReview(
                request.getBookingId(),
                jwt.getSubject(),
                jwt.getClaimAsString("role"),
                request.getRating(),
                request.getComment()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                        "success", true,
                        "message", "Review submitted successfully",
                        "data", review
                )
        );
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<?> getPropertyReviews(
            @PathVariable Long propertyId) {

        List<Review> reviews =
                reviewService.getReviewsForProperty(propertyId);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "data", reviews
                )
        );
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyReviews(
            @AuthenticationPrincipal Jwt jwt) {

        List<Review> reviews =
                reviewService.getReviewsForCustomer(jwt.getSubject());

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "data", reviews
                )
        );
    }
}
