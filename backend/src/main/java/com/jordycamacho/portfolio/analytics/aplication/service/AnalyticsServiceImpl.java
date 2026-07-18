package com.jordycamacho.portfolio.analytics.aplication.service;

import com.jordycamacho.portfolio.analytics.aplication.dto.request.AnalyticsEventRequest;
import com.jordycamacho.portfolio.analytics.aplication.port.input.AnalyticsUseCase;
import com.jordycamacho.portfolio.analytics.aplication.port.output.AnalyticsPersistencePort;
import com.jordycamacho.portfolio.analytics.domain.model.AnalyticsEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
@RequiredArgsConstructor
@Slf4j
public class AnalyticsServiceImpl implements AnalyticsUseCase {

    private final AnalyticsPersistencePort persistencePort;

    @Override
    @Async
    public void record(AnalyticsEventRequest request, String sourceIp, String userAgent) {
        try {
            AnalyticsEvent event = AnalyticsEvent.builder()
                    .event(request.getEvent())
                    .path(request.getPath())
                    .referrer(request.getReferrer())
                    .sourceIp(sourceIp)
                    .userAgent(userAgent)
                    .occurredAt(Instant.now())
                    .build();
            persistencePort.save(event);
        } catch (Exception ex) {
            log.warn("ANALYTICS_RECORD_FAILED | event={}", request.getEvent(), ex);
        }
    }
}
