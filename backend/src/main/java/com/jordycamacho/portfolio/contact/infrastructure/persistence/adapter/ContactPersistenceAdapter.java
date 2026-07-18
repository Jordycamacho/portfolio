package com.jordycamacho.portfolio.contact.infrastructure.persistence.adapter;

import com.jordycamacho.portfolio.contact.aplication.port.output.ContactPersistencePort;
import com.jordycamacho.portfolio.contact.domain.model.ContactMessage;
import com.jordycamacho.portfolio.contact.infrastructure.persistence.entity.ContactMessageEntity;
import com.jordycamacho.portfolio.contact.infrastructure.persistence.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ContactPersistenceAdapter implements ContactPersistencePort {

    private final ContactMessageRepository repository;

    @Override
    public ContactMessage save(ContactMessage message) {
        ContactMessageEntity entity = new ContactMessageEntity();
        entity.setName(message.name());
        entity.setEmail(message.email());
        entity.setCompany(message.company());
        entity.setMessage(message.message());
        entity.setSourceIp(message.sourceIp());
        entity.setUserAgent(truncate(message.userAgent(), 512));
        entity.setCreatedAt(message.createdAt());

        ContactMessageEntity saved = repository.save(entity);
        return toDomain(saved);
    }

    private ContactMessage toDomain(ContactMessageEntity e) {
        return ContactMessage.builder()
                .id(e.getId())
                .name(e.getName())
                .email(e.getEmail())
                .company(e.getCompany())
                .message(e.getMessage())
                .sourceIp(e.getSourceIp())
                .userAgent(e.getUserAgent())
                .createdAt(e.getCreatedAt())
                .build();
    }

    private String truncate(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() > max ? value.substring(0, max) : value;
    }
}
