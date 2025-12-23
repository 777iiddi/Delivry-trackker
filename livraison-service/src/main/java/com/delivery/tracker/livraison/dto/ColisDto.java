package com.delivery.tracker.livraison.dto;

import com.delivery.tracker.livraison.enums.ColisStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.UUID;

@JsonIgnoreProperties(ignoreUnknown = true)
public class ColisDto {
    private UUID id;
    private String trackingNumber;
    private ColisStatus status;
    private String username;
    private Double latitude;
    private Double longitude;
    private String destinationAddress;

    public ColisDto() {
    }

    public ColisDto(UUID id, String trackingNumber, ColisStatus status, String username, Double latitude,
            Double longitude, String destinationAddress) {
        this.id = id;
        this.trackingNumber = trackingNumber;
        this.status = status;
        this.username = username;
        this.latitude = latitude;
        this.longitude = longitude;
        this.destinationAddress = destinationAddress;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getTrackingNumber() {
        return trackingNumber;
    }

    public void setTrackingNumber(String trackingNumber) {
        this.trackingNumber = trackingNumber;
    }

    public ColisStatus getStatus() {
        return status;
    }

    public void setStatus(ColisStatus status) {
        this.status = status;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public String getDestinationAddress() {
        return destinationAddress;
    }

    public void setDestinationAddress(String destinationAddress) {
        this.destinationAddress = destinationAddress;
    }
}
