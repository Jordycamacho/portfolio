package com.jordycamacho.portfolio.project.infrastructure.persistence.repository;

import com.jordycamacho.portfolio.project.infrastructure.persistence.entity.ProjectEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<ProjectEntity, Long> {

    List<ProjectEntity> findByPublishedTrueOrderBySortOrderAsc();

    List<ProjectEntity> findByPublishedTrueAndFeaturedTrueOrderBySortOrderAsc();

    Optional<ProjectEntity> findBySlugAndPublishedTrue(String slug);
}
