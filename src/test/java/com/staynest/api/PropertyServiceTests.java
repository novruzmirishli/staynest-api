package com.staynest.api;

import com.staynest.api.dto.PropertyRequest;
import com.staynest.api.model.Property;
import com.staynest.api.repository.PropertyRepository;
import com.staynest.api.service.PropertyService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PropertyServiceTests {

    @Mock
    private PropertyRepository propertyRepository;

    @InjectMocks
    private PropertyService propertyService;

    private PropertyRequest request;

    @BeforeEach
    void setUp() {
        request = new PropertyRequest();
        request.setTitle("Modern Apartment");
        request.setDescription("A comfortable apartment in central Baku.");
        request.setPrice(new BigDecimal("120.00"));
        request.setType("RENT");
        request.setPropertyType("APARTMENT");
        request.setCity("Baku");
        request.setDistrict("Nasimi");
        request.setRooms(2);
        request.setArea(85);
        request.setGuests(4);
        request.setImage("apartment.jpg");
        request.setImages(List.of("apartment.jpg"));
        request.setAmenities(List.of("WiFi", "Kitchen"));
    }

    @Test
    void getAllPropertiesSuccessfully() {
        List<Property> properties = List.of(
                new Property(1L, "Apartment", "Description",
                        new BigDecimal("100.00"), "Baku", "2"),
                new Property(2L, "Villa", "Description",
                        new BigDecimal("200.00"), "Gabala", "3")
        );

        when(propertyRepository.findAll()).thenReturn(properties);

        List<Property> result = propertyService.getAllProperties();

        assertEquals(2, result.size());
        assertEquals("Apartment", result.get(0).getTitle());
        verify(propertyRepository).findAll();
    }

    @Test
    void getAllPropertiesReturnsEmptyList() {
        when(propertyRepository.findAll()).thenReturn(List.of());

        List<Property> result = propertyService.getAllProperties();

        assertTrue(result.isEmpty());
    }

    @Test
    void getPropertyByIdSuccessfully() {
        Property property = new Property(
                1L, "Apartment", "Description",
                new BigDecimal("100.00"), "Baku", "2"
        );

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        Property result = propertyService.getPropertyById(1L);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        assertEquals("Apartment", result.getTitle());
    }

    @Test
    void getPropertyByIdReturnsNullWhenNotFound() {
        when(propertyRepository.findById(99L))
                .thenReturn(Optional.empty());

        Property result = propertyService.getPropertyById(99L);

        assertNull(result);
    }

    @Test
    void createPropertySuccessfully() {
        when(propertyRepository.save(any(Property.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Property result = propertyService.createProperty(request, "2");

        assertEquals("Modern Apartment", result.getTitle());
        assertEquals(new BigDecimal("120.00"), result.getPrice());
        assertEquals("Nasimi, Baku", result.getLocation());
        assertEquals("2", result.getOwnerId());
        assertEquals("APARTMENT", result.getPropertyType());
        assertEquals(2, result.getRooms());
        assertEquals(List.of("WiFi", "Kitchen"), result.getAmenities());

        verify(propertyRepository).save(any(Property.class));
    }

    @Test
    void createPropertyUsesCityWhenDistrictIsNull() {
        request.setDistrict(null);

        when(propertyRepository.save(any(Property.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Property result = propertyService.createProperty(request, "2");

        assertEquals("Baku", result.getLocation());
    }

    @Test
    void updatePropertySuccessfully() {
        Property existing = new Property(
                1L, "Old Apartment", "Old description",
                new BigDecimal("90.00"), "Baku", "2"
        );

        request.setTitle("Updated Apartment");
        request.setPrice(new BigDecimal("150.00"));

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(existing));
        when(propertyRepository.save(any(Property.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Property result = propertyService.updateProperty(1L, request);

        assertNotNull(result);
        assertEquals("Updated Apartment", result.getTitle());
        assertEquals(new BigDecimal("150.00"), result.getPrice());
        assertEquals("Nasimi, Baku", result.getLocation());

        verify(propertyRepository).save(existing);
    }

    @Test
    void updatePropertyReturnsNullWhenNotFound() {
        when(propertyRepository.findById(99L))
                .thenReturn(Optional.empty());

        Property result = propertyService.updateProperty(99L, request);

        assertNull(result);
        verify(propertyRepository, never()).save(any(Property.class));
    }

    @Test
    void deletePropertySuccessfully() {
        Property property = new Property(
                1L, "Apartment", "Description",
                new BigDecimal("100.00"), "Baku", "2"
        );

        when(propertyRepository.findById(1L))
                .thenReturn(Optional.of(property));

        boolean result = propertyService.deleteProperty(1L);

        assertTrue(result);
        verify(propertyRepository).delete(property);
    }

    @Test
    void deletePropertyReturnsFalseWhenNotFound() {
        when(propertyRepository.findById(99L))
                .thenReturn(Optional.empty());

        boolean result = propertyService.deleteProperty(99L);

        assertFalse(result);
        verify(propertyRepository, never()).delete(any(Property.class));
    }
}
