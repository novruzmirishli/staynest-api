package com.staynest.api.service;

import com.staynest.api.model.Booking;
import com.staynest.api.model.Property;
import com.staynest.api.repository.BookingRepository;
import com.staynest.api.repository.PropertyRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.access.AccessDeniedException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final PropertyRepository propertyRepository;

    public BookingService(BookingRepository bookingRepository,
                          PropertyRepository propertyRepository) {
        this.bookingRepository = bookingRepository;
        this.propertyRepository = propertyRepository;
    }

    public Booking createBooking(Long propertyId,
                                 String customerId,
                                 String role,
                                 LocalDate checkIn,
                                 LocalDate checkOut) {

        if (!"CUSTOMER".equals(role)) {
            throw new AccessDeniedException(
                    "Only customers can create bookings");
        }

        if (customerId == null || customerId.isBlank()) {
            throw new IllegalArgumentException(
                    "Customer ID is required");
        }

        if (checkIn == null || checkOut == null) {
            throw new IllegalArgumentException(
                    "Check-in and check-out dates are required");
        }

        if (!checkOut.isAfter(checkIn)) {
            throw new IllegalArgumentException(
                    "Check-out must be after check-in");
        }

        if (checkIn.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Check-in date cannot be in the past");
        }

        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Property not found"));

        if (property.getOwnerId() == null) {
            throw new IllegalArgumentException(
                    "Property owner is not configured");
        }

        if (property.getOwnerId().equals(customerId)) {
            throw new IllegalArgumentException(
                    "You cannot book your own property");
        }

        long nights = ChronoUnit.DAYS.between(checkIn, checkOut);

        BigDecimal totalPrice = property.getPrice()
                        .multiply(BigDecimal.valueOf(nights));

        Booking booking = new Booking();
        booking.setPropertyId(propertyId);
        booking.setCustomerId(customerId);
        booking.setCheckIn(checkIn);
        booking.setCheckOut(checkOut);
        booking.setTotalPrice(totalPrice);
        booking.setStatus("PENDING");

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsForUser(String userId, String role) {

        if (role.equals("ADMIN")) {
            return bookingRepository.findAll();
        }

        List<Booking> bookings = new ArrayList<>();

        bookings.addAll(
                bookingRepository.findByCustomerId(userId));

        List<Property> properties =
                propertyRepository.findByOwnerId(userId);

        List<Long> propertyIds = properties.stream()
                .map(Property::getId)
                .toList();

        bookings.addAll(
                bookingRepository.findByPropertyIdIn(propertyIds));

        return bookings.stream()
                .distinct()
                .toList();
    }

    public Booking acceptBooking(Long bookingId, String userId, String role) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        Property property = propertyRepository.findById(booking.getPropertyId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Property not found"));

        if (!role.equals("ADMIN")
                && !property.getOwnerId().equals(userId)) {
            throw new AccessDeniedException(
                    "You are not allowed to accept this booking");
        }

        if (!booking.getStatus().equals("PENDING")) {
            throw new IllegalArgumentException(
                    "Only pending bookings can be accepted");
        }

        boolean hasOverlappingBooking =
                bookingRepository
                        .existsByPropertyIdAndStatusAndCheckInLessThanAndCheckOutGreaterThan(
                                booking.getPropertyId(),
                                "ACCEPTED",
                                booking.getCheckOut(),
                                booking.getCheckIn());

        if (hasOverlappingBooking) {
            throw new IllegalArgumentException(
                    "This property already has an accepted booking for these dates");
        }

        booking.setStatus("ACCEPTED");

        return bookingRepository.save(booking);
    }

    public Booking rejectBooking(Long bookingId, String userId, String role) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        Property property = propertyRepository.findById(booking.getPropertyId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Property not found"));

        if (!role.equals("ADMIN")
                && !property.getOwnerId().equals(userId)) {
            throw new AccessDeniedException(
                    "You are not allowed to reject this booking");
        }

        if (!booking.getStatus().equals("PENDING")) {
            throw new IllegalArgumentException(
                    "Only pending bookings can be rejected");
        }

        booking.setStatus("REJECTED");

        return bookingRepository.save(booking);
    }
}
