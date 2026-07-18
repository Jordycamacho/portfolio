package com.jordycamacho.portfolio.contact.infrastructure.persistence.repository;

import com.jordycamacho.portfolio.contact.infrastructure.persistence.entity.ContactMessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactMessageRepository extends JpaRepository<ContactMessageEntity, Long> {
}
