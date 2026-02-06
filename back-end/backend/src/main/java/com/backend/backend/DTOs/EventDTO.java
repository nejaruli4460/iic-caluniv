package com.backend.backend.DTOs;

import com.backend.backend.Entities.User;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

import java.time.LocalDate;

@Data

public class EventDTO {
    private Long EventId;

    private String Title;

    private String Description;

    private LocalDate eventDate;
    private String Banner;

    private Long CreatedBY;
}
