package com.staynest.api.repository;

import com.staynest.api.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByCustomerId(String customerId);

    List<Booking> findByPropertyIdIn(List<Long> propertyIds);

    boolean existsByPropertyIdAndStatusAndCheckInLessThanAndCheckOutGreaterThan(
            Long propertyId,
            String status,
            LocalDate checkOut,
            LocalDate checkIn
    );
}