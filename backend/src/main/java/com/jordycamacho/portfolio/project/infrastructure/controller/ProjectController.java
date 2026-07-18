package com.jordycamacho.portfolio.project.infrastructure.controller;

import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectDetailResponse;
import com.jordycamacho.portfolio.project.aplication.dto.response.ProjectSummaryResponse;
import com.jordycamacho.portfolio.project.aplication.port.input.ProjectUseCase;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@Tag(name = "Proyectos", description = "Catálogo público de proyectos y casos de estudio")
public class ProjectController {

    private final ProjectUseCase projectService;

    @Operation(summary = "Listar proyectos publicados (opcionalmente solo destacados)")
    @GetMapping
    public ResponseEntity<List<ProjectSummaryResponse>> list(
            @RequestParam(name = "featured", required = false, defaultValue = "false") boolean featured) {
        List<ProjectSummaryResponse> projects = featured
                ? projectService.getFeaturedProjects()
                : projectService.getPublishedProjects();
        return ResponseEntity.ok(projects);
    }

    @Operation(summary = "Obtener el detalle (caso de estudio) de un proyecto por slug")
    @GetMapping("/{slug}")
    public ResponseEntity<ProjectDetailResponse> getBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(projectService.getProjectBySlug(slug));
    }
}
