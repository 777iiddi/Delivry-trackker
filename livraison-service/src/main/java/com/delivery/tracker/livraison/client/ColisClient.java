package com.delivery.tracker.livraison.client;

import com.delivery.tracker.livraison.dto.ColisDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@FeignClient(name = "COLIS-SERVICE", path = "/api")
public interface ColisClient {

    @GetMapping("/colis/{id}")
    ColisDto getColis(@PathVariable("id") UUID id);

    @PutMapping(value = "/internal/colis/{id}/status", headers = "X-Source=Livraison-Service")
    void updateStatus(@PathVariable("id") UUID id, @RequestBody Map<String, String> status);
}
