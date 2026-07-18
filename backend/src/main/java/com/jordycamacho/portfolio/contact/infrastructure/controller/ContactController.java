package com.jordycamacho.portfolio.contact.infrastructure.controller;

import com.jordycamacho.portfolio.contact.aplication.dto.request.ContactRequest;
import com.jordycamacho.portfolio.contact.aplication.dto.response.ContactResponse;
import com.jordycamacho.portfolio.contact.aplication.port.input.ContactUseCase;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
@Tag(name = "Contacto", description = "Recepción de mensajes de clientes y reclutadores")
public class ContactController {

    private final ContactUseCase contactService;

    @Operation(summary = "Enviar un mensaje de contacto")
    @PostMapping
    public ResponseEntity<ContactResponse> submit(
            @Valid @RequestBody ContactRequest request,
            HttpServletRequest httpRequest) {
        String ip = resolveClientIp(httpRequest);
        String userAgent = httpRequest.getHeader("User-Agent");
        return ResponseEntity.ok(contactService.submit(request, ip, userAgent));
    }

    private String resolveClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (StringUtils.hasText(forwarded)) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
