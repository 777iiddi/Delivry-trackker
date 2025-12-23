package com.delivery.tracker.colis;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class ColisServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ColisServiceApplication.class, args);
    }
}
