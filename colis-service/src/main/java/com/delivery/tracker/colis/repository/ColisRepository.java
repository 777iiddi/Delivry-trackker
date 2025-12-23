package com.delivery.tracker.colis.repository;

import com.delivery.tracker.colis.entity.Colis;
import com.delivery.tracker.colis.entity.ColisStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.data.rest.core.annotation.RestResource;

import java.util.UUID;

@RepositoryRestResource(path = "colis")
public interface ColisRepository extends JpaRepository<Colis, UUID> {

    @RestResource(path = "by-tracking", rel = "by-tracking")
    Colis findByTrackingNumber(@Param("trackingNumber") String trackingNumber);

    @RestResource(path = "by-username", rel = "by-username")
    Page<Colis> findByUsername(@Param("username") String username, Pageable pageable);

    @RestResource(path = "by-status", rel = "by-status")
    Page<Colis> findByStatus(@Param("status") ColisStatus status, Pageable pageable);

    // Disable deletion globally? Or just for now allow standard behavior
}
