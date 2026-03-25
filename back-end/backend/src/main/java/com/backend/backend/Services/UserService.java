package com.backend.backend.Services;

import com.backend.backend.DTOs.UserRequestDTO;
import com.backend.backend.DTOs.UserResponseDTO;
import com.backend.backend.Entities.Role;
import com.backend.backend.Entities.User;

import com.backend.backend.Utils.FileUploadUtil;
import com.backend.backend.Utils.PasswordUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final com.backend.backend.Repository.UserRepository userRepository;
    private final com.backend.backend.Repository.RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private static final String UPLOAD_DIR="uploads/users/";

    public String imageFilenameGetter(MultipartFile image) throws IOException {
        File dir = new File(UPLOAD_DIR);
        if (!dir.exists()) dir.mkdirs();

        String filename = "event_" + System.currentTimeMillis() + "_" + image.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR, filename);
        Files.write(filePath, image.getBytes());
        return filename;
    }

    /* ================= CREATE ================= */
    @Transactional
    public UserResponseDTO createUser(UserRequestDTO dto, MultipartFile image) throws Exception {

        Role role = roleRepository.findById(dto.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found"));

        String rawPassword = PasswordUtil.generatePassword(10);

        User user = new User();
        user.setUserName(dto.getUserName());
        user.setEmailId(dto.getEmailId());
        user.setStatus(dto.getStatus());
        user.setRole(role);
        user.setPassword(rawPassword);

        if (image != null && !image.isEmpty()) {
            user.setImagePath(this.imageFilenameGetter(image));
        }

        User saved = userRepository.save(user);

        String iicId = "IIC" + LocalDate.now().getYear() + saved.getUserId();
        saved.setIIC_Id(iicId);

        userRepository.save(saved);

        System.out.println("Generated Password: " + rawPassword);

        return mapToDTO(saved);
    }

    /* ================= READ ================= */
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public UserResponseDTO
    getUserById(Long id) {
        return mapToDTO(userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found")));
    }

    /* ================= UPDATE ================= */
    @Transactional
    public UserResponseDTO updateUser(
            Long id,
            UserRequestDTO dto,
            MultipartFile image
    ) throws Exception {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        /* ===== BASIC FIELDS ===== */
        if (dto.getUserName() != null) {
            user.setUserName(dto.getUserName());
        }

        if (dto.getEmailId() != null) {
            user.setEmailId(dto.getEmailId());
        }

        if (dto.getStatus() != null) {
            user.setStatus(dto.getStatus());
        }

        /* ===== ROLE UPDATE ===== */
        if (dto.getRoleId() != null) {
            Role role = roleRepository.findById(dto.getRoleId())
                    .orElseThrow(() -> new RuntimeException("Role not found"));
            user.setRole(role);
        }

        /* ===== PASSWORD UPDATE (OPTIONAL) ===== */
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(dto.getPassword()));
        }

        /* ===== IMAGE UPDATE (OPTIONAL) ===== */
        if (image != null && !image.isEmpty()) {
            user.setImagePath(this.imageFilenameGetter(image));
        }

        User updated = userRepository.save(user);

        return mapToDTO(updated);
    }


    /* ================= DELETE ================= */
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    private UserResponseDTO mapToDTO(User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getIIC_Id(),
                user.getUserName(),
                user.getEmailId(),
                user.getStatus(),
                user.getImagePath(),
                user.getPassword()
        );
    }
}
