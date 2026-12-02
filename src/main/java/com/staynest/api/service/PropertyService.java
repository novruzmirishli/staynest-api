
package com.staynest.api.service;

import com.staynest.api.dto.PropertyRequest;
import com.staynest.api.model.Property;
import com.staynest.api.repository.PropertyRepository;
import com.staynest.api.security.MockUser;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties(MockUser user) {

        if (user.getRole().equals("ADMIN")) {
            return propertyRepository.findAll();
        }

        return propertyRepository.findAll().stream()
                .filter(property -> property.getOwnerId().equals(user.getUserId()))
                .toList();
    }

    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id).orElse(null);
    }

    public Property createProperty(PropertyRequest request, MockUser user) {

        Property property = new Property(
                null,
                request.getTitle(),
                request.getDescription(),
                request.getPricePerNight(),
                request.getLocation(),
                user.getUserId()
        );

        return propertyRepository.save(property);
    }

    public Property updateProperty(Long id, PropertyRequest request) {

        Property property = propertyRepository.findById(id).orElse(null);

        if (property == null) {
            return null;
        }

        property.setTitle(request.getTitle());
        property.setDescription(request.getDescription());
        property.setPricePerNight(request.getPricePerNight());
        property.setLocation(request.getLocation());

        return propertyRepository.save(property);
    }

    public boolean deleteProperty(Long id) {

        Property property = propertyRepository.findById(id).orElse(null);

        if (property == null) {
            return false;
        }

        propertyRepository.delete(property);
        return true;
    }
}