package com.delivery.tracker.colis.controller;

import com.delivery.tracker.colis.entity.Colis;
import com.delivery.tracker.colis.entity.ColisStatus;
import com.delivery.tracker.colis.repository.ColisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/internal/colis")
public class InternalColisController {

    @Autowired
    private ColisRepository repository;

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable UUID id, @RequestBody Map<String, String> statusMap,
            @RequestHeader(value = "X-Source", required = false) String source) {
        if (!"Livraison-Service".equals(source)) {
            return ResponseEntity.status(403).body("Access Denied: Internal use only");
        }
        String statusStr = statusMap.get("status");

        if (statusStr == null)
            return ResponseEntity.badRequest().body("Missing status");

        try {
            ColisStatus newStatus = ColisStatus.valueOf(statusStr);
            Colis colis = repository.findById(id).orElseThrow(() -> new RuntimeException("Colis not found"));
            colis.setStatus(newStatus);

            if (statusMap.containsKey("latitude") && statusMap.containsKey("longitude")) {
                colis.setLatitude(Double.parseDouble(statusMap.get("latitude")));
                colis.setLongitude(Double.parseDouble(statusMap.get("longitude")));
            }

            repository.save(colis);
            return ResponseEntity.ok(colis);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid status enum");
        }
    }
}
