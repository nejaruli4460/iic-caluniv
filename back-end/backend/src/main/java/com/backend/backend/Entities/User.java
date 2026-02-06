package com.backend.backend.Entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long UserId;

    @Column(name = "iic_id", unique = true)
    private String IIC_Id;

    @Column(name = "name", nullable = false)
    private String UserName;

    @Column(name = "email", nullable = false, unique = true)
    private String EmailId;

    @Column(name = "password", nullable = false)
    private String Password;
    private String imagePath;
    @Column(name = "status")
    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "user_committee",
            joinColumns = @JoinColumn(name = "user_id", referencedColumnName = "UserId"),
            inverseJoinColumns = @JoinColumn(name = "committee_id", referencedColumnName = "Cid")
    )
    private Set<Committee> committees = new HashSet<>();

    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Event> event;
}
