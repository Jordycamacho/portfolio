package com.jordycamacho.portfolio.project.aplication.dto.response;

import java.util.List;

public record CaseStudyResponse(
        String problem,
        String solution,
        String architecture,
        List<String> highlights) {
}
