package com.jordycamacho.portfolio.project.infrastructure.persistence.adapter;

import com.jordycamacho.portfolio.project.aplication.port.output.ProjectPersistencePort;
import com.jordycamacho.portfolio.project.domain.model.Project;
import com.jordycamacho.portfolio.project.infrastructure.persistence.converter.ProjectConverter;
import com.jordycamacho.portfolio.project.infrastructure.persistence.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
@Slf4j
public class ProjectPersistenceAdapter implements ProjectPersistencePort {

    private final ProjectRepository projectRepository;
    private final ProjectConverter projectConverter;

    @Override
    public List<Project> findAllOrdered() {
        log.debug("PERSISTENCE_FIND_ALL_ORDERED");
        return projectRepository.findByPublishedTrueOrderBySortOrderAsc().stream()
                .map(projectConverter::toDomain)
                .toList();
    }

    @Override
    public List<Project> findFeatured() {
        log.debug("PERSISTENCE_FIND_FEATURED");
        return projectRepository.findByPublishedTrueAndFeaturedTrueOrderBySortOrderAsc().stream()
                .map(projectConverter::toDomain)
                .toList();
    }

    @Override
    public Optional<Project> findBySlug(String slug) {
        log.debug("PERSISTENCE_FIND_BY_SLUG | slug={}", slug);
        return projectRepository.findBySlugAndPublishedTrue(slug)
                .map(projectConverter::toDomain);
    }
}
