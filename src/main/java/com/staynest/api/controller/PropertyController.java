package com.staynest.api.controller;

import com.staynest.api.dto.PropertyRequest;
import com.staynest.api.model.Property;
import com.staynest.api.service.PropertyService;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/properties")
public class PropertyController {

    private final PropertyService propertyService;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping
    public ResponseEntity<?> getAllProperties() {
        List<Property> properties = propertyService.getAllProperties();

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Properties retrieved successfully",
                "data", properties,
                "meta", Map.of(
                        "total", properties.size(),
                        "page", 1,
                        "perPage", properties.size()
                )
        ));
    }

      @GetMapping("/my-properties")
    public ResponseEntity<?> getMyProperties(
            @AuthenticationPrincipal Jwt jwt) {

        String userId = jwt.getSubject();

        List<Property> properties = propertyService.getPropertiesByOwner(userId);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Your properties retrieved successfully",
                "data", properties));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getPropertyById(@PathVariable Long id) {
        Property property = propertyService.getPropertyById(id);

        if (property == null) {
            return notFound();
        }

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Property retrieved successfully",
                "data", property
        ));
    }

    @PostMapping
    public ResponseEntity<?> createProperty(
            @Valid @RequestBody PropertyRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        String userId = jwt.getSubject();
        String role = jwt.getClaimAsString("role");

        if (!"OWNER".equals(role) && !"ADMIN".equals(role)) {
            return forbidden();
        }

        Property property = propertyService.createProperty(request, userId);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "Property created successfully",
                "data", property
        ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProperty(
            @PathVariable Long id,
            @Valid @RequestBody PropertyRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        String userId = jwt.getSubject();
        String role = jwt.getClaimAsString("role");

        Property property = propertyService.getPropertyById(id);

        if (property == null) {
            return notFound();
        }

        if (!"ADMIN".equals(role) && !userId.equals(property.getOwnerId())) {
            return forbidden();
        }

        Property updatedProperty = propertyService.updateProperty(id, request);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Property updated successfully",
                "data", updatedProperty
        ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProperty(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt) {

        String userId = jwt.getSubject();
        String role = jwt.getClaimAsString("role");

        Property property = propertyService.getPropertyById(id);

        if (property == null) {
            return notFound();
        }

        if (!"ADMIN".equals(role) && !userId.equals(property.getOwnerId())) {
            return forbidden();
        }

        propertyService.deleteProperty(id);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Property deleted successfully"
        ));
    }

    private ResponseEntity<?> notFound() {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                "success", false,
                "error", Map.of(
                        "code", "NOT_FOUND",
                        "message", "Property not found"
                )
        ));
    }

    private ResponseEntity<?> forbidden() {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of(
                "success", false,
                "error", Map.of(
                        "code", "FORBIDDEN",
                        "message", "You are not allowed to manage this property"
                )
        ));
    }
}
