
package com.staynest.api.controller;

import com.staynest.api.dto.BookingRequest;
import com.staynest.api.model.Booking;
import com.staynest.api.security.MockAuthenticationService;
import com.staynest.api.security.MockUser;
import com.staynest.api.service.BookingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {

    private final BookingService bookingService;
    private final MockAuthenticationService authenticationService;

    public BookingController(
            BookingService bookingService,
            MockAuthenticationService authenticationService) {
        this.bookingService = bookingService;
        this.authenticationService = authenticationService;
    }

    @PostMapping
    public ResponseEntity<?> createBooking(
            @Valid @RequestBody BookingRequest request,
            @RequestHeader(value = "Authorization", required = false) String token) {

        MockUser user = authenticationService.authenticate(token);

        if (user == null) {
            return unauthorizedResponse();
        }

        try {
            Booking booking = bookingService.createBooking(
                    request.getPropertyId(),
                    user.getUserId(),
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
            @RequestHeader(value = "Authorization", required = false) String token) {

        MockUser user = authenticationService.authenticate(token);

        if (user == null) {
            return unauthorizedResponse();
        }

        List<Booking> bookings = bookingService.getBookingsForUser(
                user.getUserId(),
                user.getRole()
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
            @RequestHeader(value = "Authorization", required = false) String token) {

        MockUser user = authenticationService.authenticate(token);

        if (user == null) {
            return unauthorizedResponse();
        }

        try {
            Booking booking = bookingService.acceptBooking(
                    id,
                    user.getUserId(),
                    user.getRole()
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
            @RequestHeader(value = "Authorization", required = false) String token) {

        MockUser user = authenticationService.authenticate(token);

        if (user == null) {
            return unauthorizedResponse();
        }

        try {
            Booking booking = bookingService.rejectBooking(
                    id,
                    user.getUserId(),
                    user.getRole()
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

    private ResponseEntity<?> unauthorizedResponse() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of(
                        "success", false,
                        "message", "Unauthorized. Please provide a valid token."
                )
        );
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
