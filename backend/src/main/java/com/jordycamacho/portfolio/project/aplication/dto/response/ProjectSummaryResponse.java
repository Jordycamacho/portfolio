package com.jordycamacho.portfolio.project.aplication.dto.response;

import java.util.List;

public record ProjectSummaryResponse(
        String slug,
        String title,
        String tagline,
        String summary,
        String role,
        String status,
        boolean featured,
        Integer year,
        String repoUrl,
        String demoUrl,
        String coverImage,
        List<String> tech) {
}
