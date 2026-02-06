package com.backend.backend.DTOs;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserRequestDTO {
    private String userName;
    private String emailId;
    private String status;
    private Long roleId;
    private String password;
}
