package com.backend.backend.DTOs;

import com.backend.backend.Entities.Role;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

public class UserDTO {
    private Long UserId;

    private String UserName;

    private String EmailId;

    private String Password;

    private String status;


    private Long roleId;
}
