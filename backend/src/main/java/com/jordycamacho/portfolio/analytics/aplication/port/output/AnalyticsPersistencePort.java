package com.jordycamacho.portfolio.analytics.aplication.port.output;

import com.jordycamacho.portfolio.analytics.domain.model.AnalyticsEvent;

public interface AnalyticsPersistencePort {
    void save(AnalyticsEvent event);
}
