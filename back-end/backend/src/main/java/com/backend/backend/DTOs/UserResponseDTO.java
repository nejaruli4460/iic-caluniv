package com.backend.backend.DTOs;

import lombok.*;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDTO {
    private Long userId;
    private String iicId;
    private String userName;
    private String emailId;
    private String status;
    private String imagePath;
    private String Password;
}
