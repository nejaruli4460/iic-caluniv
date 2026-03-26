package com.backend.backend.Controllers;

import com.backend.backend.DTOs.RoleDTO;
import com.backend.backend.Services.RoleService;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/roles")
@RequiredArgsConstructor

public class RoleController {
    private final RoleService service;

    @GetMapping("/getAll")

    public List<RoleDTO> getAll(){
        return service.getAll();
    }
}
