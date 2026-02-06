package com.backend.backend.Services;

import com.backend.backend.DTOs.EventDTO;
import com.backend.backend.Entities.Event;
import com.backend.backend.Entities.User;
import com.backend.backend.Repository.EventRepository;
import com.backend.backend.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository repo;
    private final UserRepository userRepo;
    private final ModelMapper mapper;

    // ✅ CREATE
    public void addEvent(EventDTO dto) {
        Event event = mapper.map(dto, Event.class);

        User user = userRepo.findById(dto.getCreatedBY())
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        event.setUser(user);
        repo.save(event);
    }

    // ✅ READ ALL
    public List<EventDTO> getAllEvents() {
        return repo.findAll()
                .stream()
                .map(event -> {
                    EventDTO dto = mapper.map(event, EventDTO.class);
                    dto.setCreatedBY(event.getUser().getUserId());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    // ✅ READ BY ID
    public EventDTO getEventById(Long id) {
        Event event = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Event Not Found"));

        EventDTO dto = mapper.map(event, EventDTO.class);
        dto.setCreatedBY(event.getUser().getUserId());
        return dto;
    }

    // ✅ UPDATE
    public void updateEvent(
            Long id,
            String title,
            String desc,
            String date,
            MultipartFile banner,
            Long createdBY
    ) throws IOException {

        Event event = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Event Not Found"));

        // 1️⃣ Map controller params → DTO
        EventDTO dto = new EventDTO();
        dto.setTitle(title);
        dto.setDescription(desc);
        dto.setEventDate(LocalDate.parse(date));

        // 2️⃣ DTO → Existing Entity (ModelMapper)
        mapper.map(dto, event);

        // 3️⃣ Update user if provided
        if (createdBY != null) {
            User user = userRepo.findById(createdBY)
                    .orElseThrow(() -> new RuntimeException("User Not Found"));
            event.setUser(user);
        }

        // 4️⃣ Image update (optional)
        if (banner != null && !banner.isEmpty()) {

            // delete old image
            Path oldImage = Paths.get("uploads/events/", event.getBanner());
            Files.deleteIfExists(oldImage);

            // save new image
            String filename = "event_" + System.currentTimeMillis() + "_" + banner.getOriginalFilename();
            Path newPath = Paths.get("uploads/events/", filename);
            Files.write(newPath, banner.getBytes());

            event.setBanner(filename);
        }

        repo.save(event);
    }



    // ✅ DELETE
    public void deleteEvent(Long id) {
        Event event = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Event Not Found"));
        repo.delete(event);
    }
}
