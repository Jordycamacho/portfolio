package com.jordycamacho.portfolio.contact.infrastructure.ratelimit;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Rate limiting por IP usando una caché en memoria (Caffeine), siguiendo el mismo
 * enfoque que el rate limit del backend de JnobFit pero sin dependencia de Redis.
 */
@Service
public class ContactRateLimitService {

    private final int maxPerWindow;
    private final Cache<String, AtomicInteger> counters;

    public ContactRateLimitService(
            @Value("${app.contact.rate-limit.max:5}") int maxPerWindow,
            @Value("${app.contact.rate-limit.window-minutes:60}") long windowMinutes) {
        this.maxPerWindow = maxPerWindow;
        this.counters = Caffeine.newBuilder()
                .expireAfterWrite(Duration.ofMinutes(windowMinutes))
                .maximumSize(10_000)
                .build();
    }

    public boolean isAllowed(String ip) {
        String key = ip == null ? "unknown" : ip;
        AtomicInteger counter = counters.get(key, k -> new AtomicInteger(0));
        return counter.incrementAndGet() <= maxPerWindow;
    }
}
