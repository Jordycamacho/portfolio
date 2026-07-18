package com.jordycamacho.portfolio.analytics.infrastructure.controller;

import com.jordycamacho.portfolio.analytics.aplication.dto.request.AnalyticsEventRequest;
import com.jordycamacho.portfolio.analytics.aplication.port.input.AnalyticsUseCase;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@Tag(name = "Analítica", description = "Registro de eventos de visita propios del portafolio")
public class AnalyticsController {

    private final AnalyticsUseCase analyticsService;

    @Operation(summary = "Registrar un evento de analítica (page view, click, etc.)")
    @PostMapping("/events")
    public ResponseEntity<Void> record(
            @Valid @RequestBody AnalyticsEventRequest request,
            HttpServletRequest httpRequest) {
        String ip = resolveClientIp(httpRequest);
        analyticsService.record(request, ip, httpRequest.getHeader("User-Agent"));
        return ResponseEntity.accepted().build();
    }

    private String resolveClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (StringUtils.hasText(forwarded)) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
