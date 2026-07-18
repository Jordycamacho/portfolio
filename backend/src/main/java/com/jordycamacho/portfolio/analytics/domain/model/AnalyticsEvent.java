package com.jordycamacho.portfolio.analytics.domain.model;

import lombok.Builder;

import java.time.Instant;

@Builder
public record AnalyticsEvent(
        String event,
        String path,
        String referrer,
        String sourceIp,
        String userAgent,
        Instant occurredAt) {
}
