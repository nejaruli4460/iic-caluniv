package com.backend.backend.Entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;


import java.util.List;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
public class Role {
    @Id
    private Long Rid;
    @Column(name="role_name")
    private String Rname;

    @OneToMany(mappedBy = "role",fetch = FetchType.LAZY)
    @JsonIgnore
    private List<User> users;
}
