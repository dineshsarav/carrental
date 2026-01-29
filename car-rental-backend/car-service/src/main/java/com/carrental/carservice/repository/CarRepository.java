package com.carrental.carservice.repository;

import com.carrental.carservice.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByAvailableTrue();
    
    @Query("SELECT c FROM Car c WHERE c.available = true AND " +
           "(:location IS NULL OR c.location = :location) AND " +
           "(:maxPrice IS NULL OR c.pricePerDay <= :maxPrice)")
    List<Car> findAvailableCars(@Param("location") String location, 
                               @Param("maxPrice") BigDecimal maxPrice);
}