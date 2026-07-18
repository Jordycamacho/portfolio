package com.jordycamacho.portfolio.project.infrastructure.persistence.entity;

import com.jordycamacho.portfolio.project.domain.model.ProjectStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
@Data
public class ProjectEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String title;

    private String tagline;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String role;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ProjectStatus status = ProjectStatus.WIP;

    @Column(nullable = false)
    private boolean featured = false;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder = 0;

    @Column(nullable = false)
    private boolean published = true;

    @Column(name = "project_year")
    private Integer year;

    @Column(name = "repo_url")
    private String repoUrl;

    @Column(name = "demo_url")
    private String demoUrl;

    @Column(name = "cover_image")
    private String coverImage;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_tech", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tech")
    @OrderColumn(name = "position")
    private List<String> tech = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_metric", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "position")
    private List<MetricEmbeddable> metrics = new ArrayList<>();

    // ── Caso de estudio (embebido en la propia tabla; nullable) ───────────────
    @Column(name = "case_problem", columnDefinition = "TEXT")
    private String caseProblem;

    @Column(name = "case_solution", columnDefinition = "TEXT")
    private String caseSolution;

    @Column(name = "case_architecture", columnDefinition = "TEXT")
    private String caseArchitecture;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_case_highlight", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "highlight", columnDefinition = "TEXT")
    @OrderColumn(name = "position")
    private List<String> caseHighlights = new ArrayList<>();
}
