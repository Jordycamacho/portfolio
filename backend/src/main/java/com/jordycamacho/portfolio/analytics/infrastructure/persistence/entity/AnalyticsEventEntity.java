package com.jordycamacho.portfolio.analytics.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;

@Entity
@Table(name = "analytics_events", indexes = {
        @Index(name = "idx_analytics_occurred_at", columnList = "occurred_at"),
        @Index(name = "idx_analytics_event", columnList = "event")
})
@Data
public class AnalyticsEventEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 64)
    private String event;

    @Column(length = 512)
    private String path;

    @Column(length = 512)
    private String referrer;

    @Column(name = "source_ip")
    private String sourceIp;

    @Column(name = "user_agent", length = 512)
    private String userAgent;

    @Column(name = "occurred_at", nullable = false)
    private Instant occurredAt = Instant.now();
}
