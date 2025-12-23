package com.delivery.tracker.livraison.service;

import com.delivery.tracker.livraison.client.ColisClient;
import com.delivery.tracker.livraison.dto.ColisDto;
import com.delivery.tracker.livraison.enums.ColisStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.UUID;

@Service
public class LivraisonService {

    @Autowired
    private ColisClient colisClient;

    public void ship(UUID id) {
        // Shipped from China -> In Transit (e.g. Flight over Middle East/Europe)
        transition(id, ColisStatus.CREATED, ColisStatus.IN_TRANSIT_FROM_SUPPLIER, 30.0444, 31.2357); // Cairo (Transit
                                                                                                     // Hub)
    }

    public void receive(UUID id) {
        // Arrived at Rabat Hub (Morocco Capital)
        transition(id, ColisStatus.IN_TRANSIT_FROM_SUPPLIER, ColisStatus.ARRIVED_AT_RABAT, 34.020882, -6.841650);
    }

    public void dispatch(UUID id) {
        // Dispatched to Casablanca (Economic Capital)
        transition(id, ColisStatus.ARRIVED_AT_RABAT, ColisStatus.OUT_FOR_LOCAL_DELIVERY, 33.5731, -7.5898);
    }

    private static final java.util.Map<String, double[]> CITY_COORDINATES = new java.util.HashMap<>();

    static {
        CITY_COORDINATES.put("casablanca", new double[] { 33.5731, -7.5898 });
        CITY_COORDINATES.put("rabat", new double[] { 34.0209, -6.8416 });
        CITY_COORDINATES.put("fes", new double[] { 34.0181, -5.0078 });
        CITY_COORDINATES.put("fez", new double[] { 34.0181, -5.0078 });
        CITY_COORDINATES.put("marrakech", new double[] { 31.6295, -7.9811 });
        CITY_COORDINATES.put("marrakesh", new double[] { 31.6295, -7.9811 });
        CITY_COORDINATES.put("tanger", new double[] { 35.7595, -5.8340 });
        CITY_COORDINATES.put("tangier", new double[] { 35.7595, -5.8340 });
        CITY_COORDINATES.put("agadir", new double[] { 30.4278, -9.5981 });
        CITY_COORDINATES.put("meknes", new double[] { 33.8935, -5.5547 });
        CITY_COORDINATES.put("oujda", new double[] { 34.6814, -1.9076 });
        CITY_COORDINATES.put("kenitra", new double[] { 34.2541, -6.5890 });
        CITY_COORDINATES.put("tetouan", new double[] { 35.5889, -5.3626 });
        CITY_COORDINATES.put("safi", new double[] { 32.3254, -9.2556 });
        CITY_COORDINATES.put("mohammedia", new double[] { 33.6873, -7.3829 });
        CITY_COORDINATES.put("khouribga", new double[] { 32.8810, -6.9063 });
        CITY_COORDINATES.put("beni mellal", new double[] { 32.3424, -6.3608 });
        CITY_COORDINATES.put("el jadida", new double[] { 33.2316, -8.5007 });
        CITY_COORDINATES.put("taza", new double[] { 34.21, -4.01 });
        CITY_COORDINATES.put("nador", new double[] { 35.1667, -2.9333 });
        CITY_COORDINATES.put("settat", new double[] { 33.0010, -7.6166 });
        CITY_COORDINATES.put("larache", new double[] { 35.1833, -6.1500 });
        CITY_COORDINATES.put("khemisset", new double[] { 33.8167, -6.0667 });
        CITY_COORDINATES.put("guelmim", new double[] { 28.9833, -10.0667 });
        CITY_COORDINATES.put("berrechid", new double[] { 33.2667, -7.5833 });
        CITY_COORDINATES.put("ouarzazate", new double[] { 30.9167, -6.9167 });
        CITY_COORDINATES.put("errachidia", new double[] { 31.9333, -4.4167 });
        CITY_COORDINATES.put("essaouira", new double[] { 31.5085, -9.7595 });
        CITY_COORDINATES.put("al hoceima", new double[] { 35.2500, -3.9333 });
        CITY_COORDINATES.put("dakhla", new double[] { 23.6848, -15.9579 });
        CITY_COORDINATES.put("laayoune", new double[] { 27.1253, -13.1625 });
    }

    public void deliver(UUID id) {
        // Find rough coordinates for delivery based on destination city
        ColisDto colis = colisClient.getColis(id);
        double lat = 33.5731; // Default Casablanca
        double lon = -7.5898;

        if (colis != null && colis.getDestinationAddress() != null) {
            String dest = colis.getDestinationAddress().toLowerCase();
            // Simple robust matching
            for (java.util.Map.Entry<String, double[]> entry : CITY_COORDINATES.entrySet()) {
                if (dest.contains(entry.getKey())) {
                    lat = entry.getValue()[0];
                    lon = entry.getValue()[1];
                    // Add small random jitter so multiple deliveries don't stack perfectly
                    lat += (Math.random() - 0.5) * 0.01;
                    lon += (Math.random() - 0.5) * 0.01;
                    break;
                }
            }
        }
        transition(id, ColisStatus.OUT_FOR_LOCAL_DELIVERY, ColisStatus.DELIVERED, lat, lon);
    }

    public void validate(UUID id) {
        transition(id, ColisStatus.DELIVERED, ColisStatus.VALIDATED, null, null);
    }

    private void transition(UUID id, ColisStatus expectedCurrent, ColisStatus next, Double lat, Double lon) {
        ColisDto colis = colisClient.getColis(id);
        if (colis == null) {
            throw new RuntimeException("Colis not found");
        }
        if (colis.getStatus() != expectedCurrent) {
            throw new IllegalStateException(
                    "Invalid transition. Current status: " + colis.getStatus() + ", Expected: " + expectedCurrent);
        }
        // Update
        java.util.Map<String, String> updates = new java.util.HashMap<>();
        updates.put("status", next.name());
        if (lat != null && lon != null) {
            updates.put("latitude", String.valueOf(lat));
            updates.put("longitude", String.valueOf(lon));
        }
        colisClient.updateStatus(id, updates);
    }
}
