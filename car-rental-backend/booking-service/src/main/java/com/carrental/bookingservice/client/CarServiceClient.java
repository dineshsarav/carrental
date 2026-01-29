package com.carrental.bookingservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@FeignClient(name = "car-service")
public interface CarServiceClient {
    
    @PutMapping("/cars/{id}/availability")
    void updateCarAvailability(@PathVariable Long id, @RequestBody Map<String, Boolean> availability);
    
    @GetMapping("/cars/{id}")
    Map<String, Object> getCarById(@PathVariable Long id);
}