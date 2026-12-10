
package com.staynest.api.controller;

import com.staynest.api.dto.BookingRequest;
import com.staynest.api.model.Booking;
import com.staynest.api.service.BookingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<?> createBooking(
            @Valid @RequestBody BookingRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        try {
            String userId = jwt.getSubject();
            String role = jwt.getClaimAsString("role");

            Booking booking = bookingService.createBooking(
                    request.getPropertyId(),
                    userId,
                    role,
                    request.getCheckIn(),
                    request.getCheckOut()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "success", true,
                            "message", "Booking request created successfully",
                            "data", booking
                    )
            );

        } catch (IllegalArgumentException ex) {
            return badRequestResponse(ex.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getBookings(
            @AuthenticationPrincipal Jwt jwt) {

        String userId = jwt.getSubject();
        String role = jwt.getClaimAsString("role");

        List<Booking> bookings = bookingService.getBookingsForUser(
                userId,
                role
        );

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "data", bookings
                )
        );
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<?> acceptBooking(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt) {

        try {
            Booking booking = bookingService.acceptBooking(
                    id,
                    jwt.getSubject(),
                    jwt.getClaimAsString("role")
            );

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message", "Booking accepted successfully",
                            "data", booking
                    )
            );

        } catch (IllegalArgumentException ex) {
            return badRequestResponse(ex.getMessage());
        }
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectBooking(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt) {

        try {
            Booking booking = bookingService.rejectBooking(
                    id,
                    jwt.getSubject(),
                    jwt.getClaimAsString("role")
            );

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message", "Booking rejected successfully",
                            "data", booking
                    )
            );

        } catch (IllegalArgumentException ex) {
            return badRequestResponse(ex.getMessage());
        }
    }

    private ResponseEntity<?> badRequestResponse(String message) {
        return ResponseEntity.badRequest().body(
                Map.of(
                        "success", false,
                        "message", message
                )
        );
    }
}
