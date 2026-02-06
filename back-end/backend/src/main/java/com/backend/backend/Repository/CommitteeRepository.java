package com.backend.backend.Repository;

import com.backend.backend.Entities.Committee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommitteeRepository extends JpaRepository<Committee, Long> {
}