package com.jordycamacho.portfolio.contact.aplication.service;

import com.jordycamacho.portfolio.contact.aplication.dto.request.ContactRequest;
import com.jordycamacho.portfolio.contact.aplication.dto.response.ContactResponse;
import com.jordycamacho.portfolio.contact.aplication.port.input.ContactUseCase;
import com.jordycamacho.portfolio.contact.aplication.port.output.ContactNotificationPort;
import com.jordycamacho.portfolio.contact.aplication.port.output.ContactPersistencePort;
import com.jordycamacho.portfolio.contact.domain.model.ContactMessage;
import com.jordycamacho.portfolio.contact.infrastructure.ratelimit.ContactRateLimitService;
import com.jordycamacho.portfolio.shared.web.RateLimitExceededException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContactServiceImpl implements ContactUseCase {

    private final ContactPersistencePort contactPersistencePort;
    private final ContactNotificationPort contactNotificationPort;
    private final ContactRateLimitService rateLimitService;

    @Override
    @Transactional
    public ContactResponse submit(ContactRequest request, String sourceIp, String userAgent) {
        if (!rateLimitService.isAllowed(sourceIp)) {
            log.warn("CONTACT_RATE_LIMITED | ip={}", sourceIp);
            throw new RateLimitExceededException("Has enviado demasiados mensajes. Inténtalo más tarde.");
        }

        ContactMessage message = ContactMessage.builder()
                .name(request.getName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .company(request.getCompany() != null ? request.getCompany().trim() : null)
                .message(request.getMessage().trim())
                .sourceIp(sourceIp)
                .userAgent(userAgent)
                .createdAt(Instant.now())
                .build();

        ContactMessage saved = contactPersistencePort.save(message);
        log.info("CONTACT_MESSAGE_SAVED | id={} | email={}", saved.id(), saved.email());

        try {
            contactNotificationPort.notifyNewMessage(saved);
        } catch (Exception ex) {
            // El mensaje ya está persistido; no fallamos la petición si el correo falla.
            log.error("CONTACT_NOTIFICATION_FAILED | id={}", saved.id(), ex);
        }

        return ContactResponse.success();
    }
}
