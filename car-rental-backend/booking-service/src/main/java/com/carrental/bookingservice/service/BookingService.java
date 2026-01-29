package com.carrental.bookingservice.service;

import com.carrental.bookingservice.client.CarServiceClient;
import com.carrental.bookingservice.entity.Booking;
import com.carrental.bookingservice.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private CarServiceClient carServiceClient;
    
    public Booking createBooking(Long userId, Long carId, LocalDate startDate, LocalDate endDate) {
        // Check for conflicting bookings
        List<Booking> conflicts = bookingRepository.findConflictingBookings(carId, startDate, endDate);
        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Car is not available for the selected dates");
        }
        
        // Get car details and calculate price
        Map<String, Object> car = carServiceClient.getCarById(carId);
        BigDecimal pricePerDay = new BigDecimal(car.get("pricePerDay").toString());
        long days = ChronoUnit.DAYS.between(startDate, endDate) + 1;
        BigDecimal totalPrice = pricePerDay.multiply(BigDecimal.valueOf(days));
        
        Booking booking = new Booking(userId, carId, startDate, endDate, totalPrice);
        return bookingRepository.save(booking);
    }
    
    public List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
    
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }
    
    public boolean cancelBooking(Long bookingId) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus(Booking.BookingStatus.CANCELLED);
            bookingRepository.save(booking);
            
            // Update car availability
            carServiceClient.updateCarAvailability(booking.getCarId(), Map.of("available", true));
            return true;
        }
        return false;
    }
    
    public boolean confirmBooking(Long bookingId) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus(Booking.BookingStatus.CONFIRMED);
            bookingRepository.save(booking);
            
            // Update car availability
            carServiceClient.updateCarAvailability(booking.getCarId(), Map.of("available", false));
            return true;
        }
        return false;
    }
}