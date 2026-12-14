package com.staynest.api.service;

import com.staynest.api.dto.PropertyRequest;
import com.staynest.api.model.Property;
import com.staynest.api.repository.PropertyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public List<Property> getPropertiesByOwner(String ownerId) {
        return propertyRepository.findByOwnerId(ownerId);
    }

    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id).orElse(null);
    }

    public Property createProperty(PropertyRequest request, String ownerId) {
        Property property = new Property();

        property.setTitle(request.getTitle());
        property.setDescription(request.getDescription());
        property.setPrice(request.getPrice());
        property.setType(request.getType());
        property.setPropertyType(request.getPropertyType());
        property.setCity(request.getCity());
        property.setDistrict(request.getDistrict());
        property.setLocation(request.getDistrict() == null
                ? request.getCity()
                : request.getDistrict() + ", " + request.getCity());
        property.setRooms(request.getRooms());
        property.setArea(request.getArea());
        property.setGuests(request.getGuests());
        property.setImage(request.getImage());
        property.setImages(request.getImages());
        property.setAmenities(request.getAmenities());
       property.setOwnerId(ownerId);

        return propertyRepository.save(property);
    }

    public Property updateProperty(Long id, PropertyRequest request) {
        Property property = getPropertyById(id);

        if (property == null) {
            return null;
        }

        property.setTitle(request.getTitle());
        property.setDescription(request.getDescription());
        property.setPrice(request.getPrice());
        property.setType(request.getType());
        property.setPropertyType(request.getPropertyType());
        property.setCity(request.getCity());
        property.setDistrict(request.getDistrict());
        property.setLocation(request.getDistrict() == null
                ? request.getCity()
                : request.getDistrict() + ", " + request.getCity());
        property.setRooms(request.getRooms());
        property.setArea(request.getArea());
        property.setGuests(request.getGuests());
        property.setImage(request.getImage());
        property.setImages(request.getImages());
        property.setAmenities(request.getAmenities());

        return propertyRepository.save(property);
    }

    public boolean deleteProperty(Long id) {
        Property property = getPropertyById(id);

        if (property == null) {
            return false;
        }

        propertyRepository.delete(property);
        return true;
    }
}