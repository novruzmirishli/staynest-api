package com.staynest.api.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final String apiKey;

    private static final String MODEL = "gemini-3.5-flash-lite";

    public GeminiService(@Value("${google.api.key:}") String apiKey) {
        this.apiKey = apiKey;
    }

    public String generateResponse(String message) {

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                "AI service is not configured. Please contact the administrator."
            );
        }

        Client client = Client.builder()
                .apiKey(apiKey)
                .build();

        String prompt = """
                You are the StayNest AI Assistant, helping users
                with rental accommodation in Azerbaijan.

                Your responsibilities:
                - Answer questions about renting properties.
                - Help users understand bookings and rental processes.
                - Provide helpful travel and accommodation suggestions
                  in Azerbaijan.
                - Be friendly, clear and concise.
                - If you do not know something, say so honestly.
                - Never invent property availability, prices or bookings.
                - Explain that actual availability must be checked
                  on the StayNest platform.

                User question:
                """ + message;

        GenerateContentResponse response =
                client.models.generateContent(MODEL, prompt, null);

        String answer = response.text();

        if (answer == null || answer.isBlank()) {
            throw new RuntimeException(
                "Gemini returned an empty response."
            );
        }

        return answer;
    }
}
