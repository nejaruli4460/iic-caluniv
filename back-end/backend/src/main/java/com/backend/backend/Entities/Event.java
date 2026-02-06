package com.backend.backend.Entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ManyToAny;

import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
public class Event {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long EventId;
    @Column(name="event_title",length = 100,nullable = false)
    private String Title;
    @Column(name="event_description",nullable = false)
    private String Description;
    @Column(name="event_date",nullable = false)
    private LocalDate eventDate;
    private String Banner;

    @ManyToOne(fetch = FetchType.LAZY)

    @JoinColumn(name="created_by")

    private User user;

}
