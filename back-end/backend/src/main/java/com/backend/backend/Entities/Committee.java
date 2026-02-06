package com.backend.backend.Entities;

import com.backend.backend.Enumerators.CommitteeName;
import com.backend.backend.Enumerators.CommitteeType;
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
public class Committee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Cid;
    @Enumerated(EnumType.STRING)
    private CommitteeType Type;
    @Enumerated(EnumType.STRING)
    private CommitteeName Cname;
    @Column(name="description")
    private String Desc;
    @Column(name="academic_year")
    private String Year;
    private String Designation;

    @ManyToMany(mappedBy ="committees",fetch = FetchType.LAZY)
    @JsonIgnore
    private Set<User> Users=new HashSet<>();


}
