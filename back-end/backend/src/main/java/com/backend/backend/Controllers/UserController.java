package com.backend.backend.Controllers;

import com.backend.backend.DTOs.UserRequestDTO;
import com.backend.backend.DTOs.UserResponseDTO;
import com.backend.backend.Services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin
public class UserController {

    private final UserService userService;

    /* CREATE */
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<UserResponseDTO> createUser(
            @RequestPart("data") UserRequestDTO dto,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) throws Exception {
        return ResponseEntity.ok(userService.createUser(dto, image));
    }

    /* READ */
    @GetMapping
    public List<UserResponseDTO> getAll() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public UserResponseDTO getById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    /* UPDATE */
    @PutMapping(value = "/{id}", consumes = "multipart/form-data")
    public UserResponseDTO updateUser(
            @PathVariable Long id,
            @RequestPart("data") UserRequestDTO dto,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) throws Exception {
        return userService.updateUser(id, dto, image);
    }

    /* DELETE */
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        userService.deleteUser(id);
    }
    @GetMapping("/image/{name}")
    public ResponseEntity<byte[]> getEventImage(@PathVariable String name) throws IOException {

        Path imagePath = Paths.get("uploads/users/", name);

        if (!Files.exists(imagePath)) {
            return ResponseEntity.notFound().build();
        }

        byte[] imageBytes = Files.readAllBytes(imagePath);

        return ResponseEntity.ok()
                .header("Content-Type", Files.probeContentType(imagePath))
                .body(imageBytes);
    }
}

