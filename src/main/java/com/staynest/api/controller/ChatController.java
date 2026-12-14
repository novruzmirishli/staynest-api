package com.staynest.api.controller;

import com.staynest.api.dto.ChatRequest;
import com.staynest.api.service.GeminiService;

import jakarta.validation.Valid;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
public class ChatController {

    private final GeminiService geminiService;

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(
            @Valid @RequestBody ChatRequest request) {

        String answer = geminiService.generateResponse(
                request.getMessage()
        );

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "AI response generated successfully",
                "data", Map.of("answer", answer)
        ));
    }
}
