package com.jordycamacho.portfolio.contact.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;

@Entity
@Table(name = "contact_messages")
@Data
public class ContactMessageEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    private String company;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "source_ip")
    private String sourceIp;

    @Column(name = "user_agent", length = 512)
    private String userAgent;

    @Column(nullable = false)
    private String status = "NEW";

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();
}
