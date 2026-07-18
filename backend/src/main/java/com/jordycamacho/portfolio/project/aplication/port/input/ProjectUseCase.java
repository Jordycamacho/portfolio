package com.jordycamacho.portfolio.project.aplication.port.input;

import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectDetailResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectSummaryResponse;

import java.util.List;

public interface ProjectUseCase {
    List<ProjectSummaryResponse> getPublishedProjects();
    List<ProjectSummaryResponse> getFeaturedProjects();
    ProjectDetailResponse getProjectBySlug(String slug);
}
