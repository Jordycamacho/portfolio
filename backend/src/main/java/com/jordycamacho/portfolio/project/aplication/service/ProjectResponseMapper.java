package com.jordycamacho.portfolio.project.aplication.service;

import com.jordycamacho.portfolio.project.aplication.dto.response.CaseStudyResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.MetricResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectDetailResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectSummaryResponse;
import com.jordycamacho.portfolio.project.domain.model.CaseStudy;
import com.jordycamacho.portfolio.project.domain.model.Project;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProjectResponseMapper {

    public ProjectSummaryResponse toSummary(Project p) {
        return new ProjectSummaryResponse(
                p.getSlug(),
                p.getTitle(),
                p.getTagline(),
                p.getSummary(),
                p.getRole(),
                p.getStatus() != null ? p.getStatus().name() : null,
                p.isFeatured(),
                p.getYear(),
                p.getRepoUrl(),
                p.getDemoUrl(),
                p.getCoverImage(),
                p.getTech());
    }

    public ProjectDetailResponse toDetail(Project p) {
        return new ProjectDetailResponse(
                p.getSlug(),
                p.getTitle(),
                p.getTagline(),
                p.getSummary(),
                p.getDescription(),
                p.getRole(),
                p.getStatus() != null ? p.getStatus().name() : null,
                p.isFeatured(),
                p.getYear(),
                p.getRepoUrl(),
                p.getDemoUrl(),
                p.getCoverImage(),
                p.getTech(),
                toMetricResponses(p.getMetrics()),
                toCaseStudyResponse(p.getCaseStudy()));
    }

    private List<MetricResponse> toMetricResponses(List<com.jordycamacho.portfolio.project.domain.model.Metric> metrics) {
        if (metrics == null) {
            return List.of();
        }
        return metrics.stream()
                .map(m -> new MetricResponse(m.label(), m.value()))
                .toList();
    }

    private CaseStudyResponse toCaseStudyResponse(CaseStudy cs) {
        if (cs == null) {
            return null;
        }
        return new CaseStudyResponse(cs.problem(), cs.solution(), cs.architecture(), cs.highlights());
    }
}
