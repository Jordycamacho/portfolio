package com.jordycamacho.portfolio.project.aplication.service;

import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectDetailResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectSummaryResponse;
import com.jordycamacho.portfolio.project.aplication.port.input.ProjectUseCase;
import com.jordycamacho.portfolio.project.aplication.port.output.ProjectPersistencePort;
import com.jordycamacho.portfolio.shared.config.CacheConfig;
import com.jordycamacho.portfolio.shared.web.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProjectServiceImpl implements ProjectUseCase {

    private final ProjectPersistencePort projectPersistencePort;
    private final ProjectResponseMapper mapper;

    @Override
    @Cacheable(value = CacheConfig.PROJECTS_CACHE, key = "'all'")
    @Transactional(readOnly = true)
    public List<ProjectSummaryResponse> getPublishedProjects() {
        log.debug("CACHE_MISS | projects:all");
        return projectPersistencePort.findAllOrdered().stream()
                .map(mapper::toSummary)
                .toList();
    }

    @Override
    @Cacheable(value = CacheConfig.PROJECTS_CACHE, key = "'featured'")
    @Transactional(readOnly = true)
    public List<ProjectSummaryResponse> getFeaturedProjects() {
        log.debug("CACHE_MISS | projects:featured");
        return projectPersistencePort.findFeatured().stream()
                .map(mapper::toSummary)
                .toList();
    }

    @Override
    @Cacheable(value = CacheConfig.PROJECT_DETAIL_CACHE, key = "#slug")
    @Transactional(readOnly = true)
    public ProjectDetailResponse getProjectBySlug(String slug) {
        log.debug("CACHE_MISS | project-detail:{}", slug);
        return projectPersistencePort.findBySlug(slug)
                .map(mapper::toDetail)
                .orElseThrow(() -> new ResourceNotFoundException("Proyecto no encontrado: " + slug));
    }
}
