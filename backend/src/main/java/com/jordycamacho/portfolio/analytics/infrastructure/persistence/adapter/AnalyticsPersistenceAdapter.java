package com.jordycamacho.portfolio.analytics.infrastructure.persistence.adapter;

import com.jordycamacho.portfolio.analytics.aplication.port.output.AnalyticsPersistencePort;
import com.jordycamacho.portfolio.analytics.domain.model.AnalyticsEvent;
import com.jordycamacho.portfolio.analytics.infrastructure.persistence.entity.AnalyticsEventEntity;
import com.jordycamacho.portfolio.analytics.infrastructure.persistence.repository.AnalyticsEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AnalyticsPersistenceAdapter implements AnalyticsPersistencePort {

    private final AnalyticsEventRepository repository;

    @Override
    public void save(AnalyticsEvent event) {
        AnalyticsEventEntity entity = new AnalyticsEventEntity();
        entity.setEvent(event.event());
        entity.setPath(truncate(event.path(), 512));
        entity.setReferrer(truncate(event.referrer(), 512));
        entity.setSourceIp(event.sourceIp());
        entity.setUserAgent(truncate(event.userAgent(), 512));
        entity.setOccurredAt(event.occurredAt());
        repository.save(entity);
    }

    private String truncate(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() > max ? value.substring(0, max) : value;
    }
}
