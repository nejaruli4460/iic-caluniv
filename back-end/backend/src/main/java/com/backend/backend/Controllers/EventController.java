package com.backend.backend.Controllers;

import com.backend.backend.DTOs.EventDTO;
import com.backend.backend.Entities.Event;
import com.backend.backend.Services.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
@CrossOrigin
public class EventController {

    private final EventService service;
    private static final String UPLOAD_DIR = "uploads/events/";

    // CREATE
    @PostMapping("/add")
    public ResponseEntity<?> addEvent(
            @RequestParam String title,
            @RequestParam String Desc,
            @RequestParam String date,
            @RequestParam MultipartFile banner,
            @RequestParam Long id
    ) throws IOException {

        File dir = new File(UPLOAD_DIR);
        if (!dir.exists()) dir.mkdirs();

        String filename = "event_" + System.currentTimeMillis() + "_" + banner.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR, filename);
        Files.write(filePath, banner.getBytes());

        EventDTO dto = new EventDTO();
        dto.setTitle(title);
        dto.setDescription(Desc);
        dto.setEventDate(LocalDate.parse(date));
        dto.setBanner(filename);
        dto.setCreatedBY(id);

        service.addEvent(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body("Event Added Successfully");
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<EventDTO>> getAllEvents() {
        return ResponseEntity.ok(service.getAllEvents());
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<EventDTO> getEvent(@PathVariable Long id) {
        return ResponseEntity.ok(service.getEventById(id));
    }

    // UPDATE
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateEvent(
            @PathVariable Long id,
            @RequestParam String title,
            @RequestParam String Desc,
            @RequestParam String date,
            @RequestParam(required = false) MultipartFile banner,
            @RequestParam(required = false) Long createdBY
    ) throws IOException {

        service.updateEvent(id, title, Desc, date, banner, createdBY);
        return ResponseEntity.ok("Event Updated Successfully");
    }


    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEvent(@PathVariable Long id) throws IOException {
        service.deleteEvent(id);
        return ResponseEntity.ok("Event Deleted Successfully");
    }
    @GetMapping("/image/{name}")
    public ResponseEntity<byte[]> getEventImage(@PathVariable String name) throws IOException {

        Path imagePath = Paths.get("uploads/events/", name);

        if (!Files.exists(imagePath)) {
            return ResponseEntity.notFound().build();
        }

        byte[] imageBytes = Files.readAllBytes(imagePath);

        return ResponseEntity.ok()
                .header("Content-Type", Files.probeContentType(imagePath))
                .body(imageBytes);
    }

}
