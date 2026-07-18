package com.jordycamacho.portfolio.project.aplication.port.output;

import com.jordycamacho.portfolio.project.domain.model.Project;

import java.util.List;
import java.util.Optional;

public interface ProjectPersistencePort {
    List<Project> findAllOrdered();
    List<Project> findFeatured();
    Optional<Project> findBySlug(String slug);
}
