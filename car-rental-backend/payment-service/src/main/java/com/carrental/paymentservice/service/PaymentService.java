package com.carrental.paymentservice.service;

import com.carrental.paymentservice.entity.Payment;
import com.carrental.paymentservice.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    public Payment processPayment(Long bookingId, Long userId, BigDecimal amount, String paymentMethod) {
        Payment payment = new Payment(bookingId, userId, amount, paymentMethod);
        
        // Mock payment processing
        if (mockPaymentGateway(amount, paymentMethod)) {
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setTransactionId(UUID.randomUUID().toString());
        } else {
            payment.setStatus(Payment.PaymentStatus.FAILED);
        }
        
        return paymentRepository.save(payment);
    }
    
    public List<Payment> getUserPayments(Long userId) {
        return paymentRepository.findByUserId(userId);
    }
    
    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }
    
    public Optional<Payment> getPaymentByBookingId(Long bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }
    
    private boolean mockPaymentGateway(BigDecimal amount, String paymentMethod) {
        // Mock payment processing - always succeeds for demo
        return true;
    }
}