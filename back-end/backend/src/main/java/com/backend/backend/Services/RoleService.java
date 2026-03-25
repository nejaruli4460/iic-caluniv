package com.backend.backend.Services;

import com.backend.backend.DTOs.RoleDTO;
import com.backend.backend.Entities.Role;
import com.backend.backend.Repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleService {
    private final RoleRepository repo;
    private final ModelMapper modelMapper;
    public void addRole(RoleDTO dto){
        repo.save(modelMapper.map(dto, Role.class));
    }

    public List<RoleDTO> getAll(){
        List<Role> roles=repo.findAll();
        List<RoleDTO> dtos=new ArrayList<>();
        for(Role role:roles){
            dtos.add(modelMapper.map(role,RoleDTO.class));
        }
        return dtos;
    }
}
