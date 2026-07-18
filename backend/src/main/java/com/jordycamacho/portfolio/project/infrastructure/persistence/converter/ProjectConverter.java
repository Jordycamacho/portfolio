package com.jordycamacho.portfolio.project.infrastructure.persistence.converter;

import com.jordycamacho.portfolio.project.domain.model.CaseStudy;
import com.jordycamacho.portfolio.project.domain.model.Metric;
import com.jordycamacho.portfolio.project.domain.model.Project;
import com.jordycamacho.portfolio.project.infrastructure.persistence.entity.ProjectEntity;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProjectConverter {

    public Project toDomain(ProjectEntity entity) {
        return Project.builder()
                .id(entity.getId())
                .slug(entity.getSlug())
                .title(entity.getTitle())
                .tagline(entity.getTagline())
                .summary(entity.getSummary())
                .description(entity.getDescription())
                .role(entity.getRole())
                .status(entity.getStatus())
                .featured(entity.isFeatured())
                .sortOrder(entity.getSortOrder())
                .year(entity.getYear())
                .repoUrl(entity.getRepoUrl())
                .demoUrl(entity.getDemoUrl())
                .coverImage(entity.getCoverImage())
                .tech(List.copyOf(entity.getTech()))
                .metrics(entity.getMetrics().stream()
                        .map(m -> new Metric(m.getLabel(), m.getValue()))
                        .toList())
                .caseStudy(toCaseStudy(entity))
                .build();
    }

    private CaseStudy toCaseStudy(ProjectEntity entity) {
        boolean hasCaseStudy = entity.getCaseProblem() != null
                || entity.getCaseSolution() != null
                || entity.getCaseArchitecture() != null
                || (entity.getCaseHighlights() != null && !entity.getCaseHighlights().isEmpty());
        if (!hasCaseStudy) {
            return null;
        }
        return CaseStudy.builder()
                .problem(entity.getCaseProblem())
                .solution(entity.getCaseSolution())
                .architecture(entity.getCaseArchitecture())
                .highlights(List.copyOf(entity.getCaseHighlights()))
                .build();
    }
}
