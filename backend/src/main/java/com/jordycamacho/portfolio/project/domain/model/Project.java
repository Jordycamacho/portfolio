package com.jordycamacho.portfolio.project.domain.model;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class Project {
    private Long id;
    private String slug;
    private String title;
    private String tagline;
    private String summary;
    private String description;
    private String role;
    private ProjectStatus status;
    private boolean featured;
    private int sortOrder;
    private Integer year;
    private String repoUrl;
    private String demoUrl;
    private String coverImage;
    private List<String> tech;
    private List<Metric> metrics;
    private CaseStudy caseStudy;
}
