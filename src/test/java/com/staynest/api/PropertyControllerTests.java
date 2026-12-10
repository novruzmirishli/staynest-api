package com.staynest.api;

import com.staynest.api.controller.PropertyController;
import com.staynest.api.dto.PropertyRequest;
import com.staynest.api.model.Property;
import com.staynest.api.service.PropertyService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.oauth2.jwt.Jwt;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PropertyControllerTests {

    @Mock
    private PropertyService propertyService;

    @InjectMocks
    private PropertyController propertyController;

    private Jwt createJwt(String userId, String role) {
        return Jwt.withTokenValue("test-token")
                .header("alg", "none")
                .subject(userId)
                .claim("role", role)
                .build();
    }

    private Property createProperty(String ownerId) {
        Property property = new Property(
                1L,
                "Apartment",
                "Description",
                new BigDecimal("100.00"),
                "Baku",
                "2"
        );

        property.setOwnerId(ownerId);
        return property;
    }

    @Test
    void customerCannotCreateProperty() {
        ResponseEntity<?> response = propertyController.createProperty(
                new PropertyRequest(),
                createJwt("3", "CUSTOMER")
        );

        assertEquals(HttpStatus.FORBIDDEN, response.getStatusCode());
        verify(propertyService, never()).createProperty(
                any(PropertyRequest.class), anyString());
    }

    @Test
    void ownerCannotUpdateAnotherOwnersProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);

        ResponseEntity<?> response = propertyController.updateProperty(
                1L,
                new PropertyRequest(),
                createJwt("3", "OWNER")
        );

        assertEquals(HttpStatus.FORBIDDEN, response.getStatusCode());
        verify(propertyService, never()).updateProperty(
                anyLong(), any(PropertyRequest.class));
    }

    @Test
    void ownerCannotDeleteAnotherOwnersProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);

        ResponseEntity<?> response = propertyController.deleteProperty(
                1L,
                createJwt("3", "OWNER")
        );

        assertEquals(HttpStatus.FORBIDDEN, response.getStatusCode());
        verify(propertyService, never()).deleteProperty(anyLong());
    }

    @Test
    void adminCanUpdateAnotherOwnersProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);
        when(propertyService.updateProperty(
                eq(1L), any(PropertyRequest.class)
        )).thenReturn(property);

        ResponseEntity<?> response = propertyController.updateProperty(
                1L,
                new PropertyRequest(),
                createJwt("1", "ADMIN")
        );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(propertyService).updateProperty(
                eq(1L), any(PropertyRequest.class));
    }

    @Test
    void adminCanDeleteAnotherOwnersProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);

        ResponseEntity<?> response = propertyController.deleteProperty(
                1L,
                createJwt("1", "ADMIN")
        );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(propertyService).deleteProperty(1L);
    }

    @Test
    void ownerCanUpdateOwnProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);
        when(propertyService.updateProperty(
                eq(1L), any(PropertyRequest.class)
        )).thenReturn(property);

        ResponseEntity<?> response = propertyController.updateProperty(
                1L,
                new PropertyRequest(),
                createJwt("2", "OWNER")
        );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(propertyService).updateProperty(
                eq(1L), any(PropertyRequest.class));
    }

    @Test
    void ownerCanDeleteOwnProperty() {
        Property property = createProperty("2");

        when(propertyService.getPropertyById(1L)).thenReturn(property);

        ResponseEntity<?> response = propertyController.deleteProperty(
                1L,
                createJwt("2", "OWNER")
        );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(propertyService).deleteProperty(1L);
    }
}
