package com.jordycamacho.portfolio.project.domain.model;

import lombok.Builder;

import java.util.List;

@Builder
public record CaseStudy(
        String problem,
        String solution,
        String architecture,
        List<String> highlights) {
}
