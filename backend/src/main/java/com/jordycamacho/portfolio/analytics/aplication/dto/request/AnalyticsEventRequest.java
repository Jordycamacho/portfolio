package com.jordycamacho.portfolio.analytics.aplication.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AnalyticsEventRequest {

    @NotBlank(message = "El tipo de evento es obligatorio")
    @Size(max = 64)
    private String event;

    @Size(max = 512)
    private String path;

    @Size(max = 512)
    private String referrer;
}
