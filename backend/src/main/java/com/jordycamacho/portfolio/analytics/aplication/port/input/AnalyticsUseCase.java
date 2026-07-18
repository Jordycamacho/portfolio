package com.jordycamacho.portfolio.analytics.aplication.port.input;

import com.jordycamacho.portfolio.analytics.aplication.dto.request.AnalyticsEventRequest;

public interface AnalyticsUseCase {
    void record(AnalyticsEventRequest request, String sourceIp, String userAgent);
}
