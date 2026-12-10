package com.staynest.api;

import org.springframework.security.access.AccessDeniedException;

import com.staynest.api.model.Booking;
import com.staynest.api.model.Property;
import com.staynest.api.repository.BookingRepository;
import com.staynest.api.repository.PropertyRepository;
import com.staynest.api.service.BookingService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTests {

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private PropertyRepository propertyRepository;

    @InjectMocks
    private BookingService bookingService;

    private Property property;

    @BeforeEach
    void setUp() {
        property = new Property(
                1L,
                "Seaside Villa",
                "A beautiful seaside villa",
                new BigDecimal("100.00"),
                "Baku",
                "owner-1"
        );
    }

    @Test
    void createBookingSuccessfully() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(3);

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));
        when(bookingRepository.save(any(Booking.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Booking result = bookingService.createBooking(
                1L, "customer-1", "CUSTOMER", checkIn, checkOut);

        assertEquals(1L, result.getPropertyId());
        assertEquals("customer-1", result.getCustomerId());
        assertEquals(checkIn, result.getCheckIn());
        assertEquals(checkOut, result.getCheckOut());
        assertEquals(new BigDecimal("300.00"), result.getTotalPrice());
        assertEquals("PENDING", result.getStatus());

        verify(bookingRepository).save(any(Booking.class));
    }

    @Test
    void createBookingRejectsMissingCustomerId() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, " ", "CUSTOMER", checkIn, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsPropertyWithoutOwner() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        Property propertyWithoutOwner = new Property(
                1L, "Villa", "Description",
                new BigDecimal("100.00"), "Baku", null
        );

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(propertyWithoutOwner));

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", checkIn, checkOut));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void createBookingRejectsNullCheckIn() {
        LocalDate checkOut = LocalDate.now().plusDays(5);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", null, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsNullCheckOut() {
        LocalDate checkIn = LocalDate.now().plusDays(5);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", checkIn, null));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsCheckOutBeforeCheckIn() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.minusDays(1);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", checkIn, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsSameCheckInAndCheckOut() {
        LocalDate date = LocalDate.now().plusDays(5);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", date, date));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsPastCheckIn() {
        LocalDate checkIn = LocalDate.now().minusDays(1);
        LocalDate checkOut = LocalDate.now().plusDays(2);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", checkIn, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsUnknownProperty() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "customer-1", "CUSTOMER", checkIn, checkOut));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void createBookingRejectsPropertyOwner() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.createBooking(
                        1L, "owner-1", "CUSTOMER", checkIn, checkOut));

        verify(bookingRepository, never()).save(any(Booking.class));
    }


    @Test
    void createBookingRejectsOwnerRole() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        assertThrows(
                org.springframework.security.access.AccessDeniedException.class,
                () -> bookingService.createBooking(
                        1L, "owner-2", "OWNER", checkIn, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void createBookingRejectsAdminRole() {
        LocalDate checkIn = LocalDate.now().plusDays(5);
        LocalDate checkOut = checkIn.plusDays(2);

        assertThrows(
                org.springframework.security.access.AccessDeniedException.class,
                () -> bookingService.createBooking(
                        1L, "admin-1", "ADMIN", checkIn, checkOut));

        verifyNoInteractions(propertyRepository, bookingRepository);
    }

    @Test
    void getBookingsForAdminReturnsAllBookings() {
        Booking booking1 = new Booking();
        Booking booking2 = new Booking();

        when(bookingRepository.findAll())
                .thenReturn(List.of(booking1, booking2));

        List<Booking> result =
                bookingService.getBookingsForUser("admin-1", "ADMIN");

        assertEquals(2, result.size());
        verify(bookingRepository).findAll();
        verifyNoInteractions(propertyRepository);
    }

    @Test
    void getBookingsForCustomerReturnsTheirBookings() {
        Booking booking = new Booking();
        booking.setCustomerId("customer-1");

        when(bookingRepository.findByCustomerId("customer-1"))
                .thenReturn(List.of(booking));
        when(propertyRepository.findByOwnerId("customer-1"))
                .thenReturn(List.of());

        List<Booking> result =
                bookingService.getBookingsForUser("customer-1", "CUSTOMER");

        assertEquals(1, result.size());
        assertSame(booking, result.get(0));
    }

    @Test
    void getBookingsForOwnerReturnsBookingsForTheirProperties() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);

        when(bookingRepository.findByCustomerId("owner-1"))
                .thenReturn(List.of());
        when(propertyRepository.findByOwnerId("owner-1"))
                .thenReturn(List.of(property));
        when(bookingRepository.findByPropertyIdIn(List.of(1L)))
                .thenReturn(List.of(booking));

        List<Booking> result =
                bookingService.getBookingsForUser("owner-1", "OWNER");

        assertEquals(1, result.size());
        assertSame(booking, result.get(0));
    }

    @Test
    void getBookingsForUserRemovesDuplicateBookings() {
        Booking booking = new Booking();

        when(bookingRepository.findByCustomerId("customer-1"))
                .thenReturn(List.of(booking));
        when(propertyRepository.findByOwnerId("customer-1"))
                .thenReturn(List.of(property));
        when(bookingRepository.findByPropertyIdIn(List.of(1L)))
                .thenReturn(List.of(booking));

        List<Booking> result =
                bookingService.getBookingsForUser("customer-1", "CUSTOMER");

        assertEquals(1, result.size());
    }

    @Test
    void acceptBookingSuccessfully() {
        Booking booking = new Booking();
        booking.setId(1L);
        booking.setPropertyId(1L);
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));
        when(bookingRepository
                .existsByPropertyIdAndStatusAndCheckInLessThanAndCheckOutGreaterThan(
                        1L, "ACCEPTED",
                        booking.getCheckOut(), booking.getCheckIn()))
                .thenReturn(false);
        when(bookingRepository.save(any(Booking.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Booking result =
                bookingService.acceptBooking(1L, "owner-1", "OWNER");

        assertEquals("ACCEPTED", result.getStatus());
        verify(bookingRepository).save(booking);
    }

    @Test
    void acceptBookingRejectsUnknownBooking() {
        when(bookingRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.acceptBooking(
                        1L, "owner-1", "OWNER"));

        verifyNoInteractions(propertyRepository);
    }

    @Test
    void acceptBookingRejectsUnauthorizedUser() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        assertThrows(AccessDeniedException.class,
                () -> bookingService.acceptBooking(
                        1L, "another-user", "OWNER"));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void acceptBookingAllowsAdmin() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));
        when(bookingRepository
                .existsByPropertyIdAndStatusAndCheckInLessThanAndCheckOutGreaterThan(
                        1L, "ACCEPTED",
                        booking.getCheckOut(), booking.getCheckIn()))
                .thenReturn(false);
        when(bookingRepository.save(any(Booking.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Booking result =
                bookingService.acceptBooking(1L, "admin-1", "ADMIN");

        assertEquals("ACCEPTED", result.getStatus());
    }

    @Test
    void acceptBookingRejectsNonPendingBooking() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("REJECTED");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.acceptBooking(
                        1L, "owner-1", "OWNER"));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void acceptBookingRejectsOverlappingAcceptedBooking() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setCheckIn(LocalDate.now().plusDays(5));
        booking.setCheckOut(LocalDate.now().plusDays(8));
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));
        when(bookingRepository
                .existsByPropertyIdAndStatusAndCheckInLessThanAndCheckOutGreaterThan(
                        1L, "ACCEPTED",
                        booking.getCheckOut(), booking.getCheckIn()))
                .thenReturn(true);

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.acceptBooking(
                        1L, "owner-1", "OWNER"));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void rejectBookingSuccessfully() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));
        when(bookingRepository.save(any(Booking.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Booking result =
                bookingService.rejectBooking(1L, "owner-1", "OWNER");

        assertEquals("REJECTED", result.getStatus());
        verify(bookingRepository).save(booking);
    }

    @Test
    void rejectBookingRejectsUnauthorizedUser() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("PENDING");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        assertThrows(AccessDeniedException.class,
                () -> bookingService.rejectBooking(
                        1L, "another-user", "OWNER"));

        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void rejectBookingRejectsNonPendingBooking() {
        Booking booking = new Booking();
        booking.setPropertyId(1L);
        booking.setStatus("ACCEPTED");

        when(bookingRepository.findById(1L))
                .thenReturn(Optional.of(booking));
        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.rejectBooking(
                        1L, "owner-1", "OWNER"));

        verify(bookingRepository, never()).save(any(Booking.class));
    }
}
