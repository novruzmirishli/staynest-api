package com.staynest.api.repository;

import com.staynest.api.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByPropertyIdOrderByCreatedAtDesc(Long propertyId);

    List<Review> findByCustomerIdOrderByCreatedAtDesc(String customerId);

    boolean existsByBookingId(Long bookingId);
}
