package com.jordycamacho.portfolio.analytics.infrastructure.persistence.repository;

import com.jordycamacho.portfolio.analytics.infrastructure.persistence.entity.AnalyticsEventEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AnalyticsEventRepository extends JpaRepository<AnalyticsEventEntity, Long> {
}
