package com.delivery.tracker.livraison.controller;

import com.delivery.tracker.livraison.service.LivraisonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/livraisons")
public class LivraisonController {

    @Autowired
    private LivraisonService service;

    @PutMapping("/{id}/ship")
    public ResponseEntity<String> ship(@PathVariable UUID id) {
        try {
            service.ship(id);
            return ResponseEntity.ok("Shipped");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/receive")
    public ResponseEntity<String> receive(@PathVariable UUID id) {
        try {
            service.receive(id);
            return ResponseEntity.ok("Received at Hub");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/dispatch")
    public ResponseEntity<String> dispatch(@PathVariable UUID id) {
        try {
            service.dispatch(id);
            return ResponseEntity.ok("Dispatched");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/deliver")
    public ResponseEntity<String> deliver(@PathVariable UUID id) {
        try {
            service.deliver(id);
            return ResponseEntity.ok("Delivered");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/validate")
    public ResponseEntity<String> validate(@PathVariable UUID id) {
        try {
            service.validate(id);
            return ResponseEntity.ok("Validated");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
