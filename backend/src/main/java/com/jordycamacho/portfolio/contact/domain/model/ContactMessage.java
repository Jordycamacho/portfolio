package com.jordycamacho.portfolio.contact.domain.model;

import lombok.Builder;

import java.time.Instant;

@Builder
public record ContactMessage(
        Long id,
        String name,
        String email,
        String company,
        String message,
        String sourceIp,
        String userAgent,
        Instant createdAt) {
}
