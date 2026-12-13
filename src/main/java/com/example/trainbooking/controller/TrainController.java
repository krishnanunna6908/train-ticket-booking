
package com.example.trainbooking.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class TrainController {

    private final List<Map<String, Object>> trains = List.of(

        Map.of(
            "number", "12727",
            "name", "Godavari Express",
            "from", "VISAKHAPATNAM",
            "to", "HYDERABAD",
            "departure", "17:20",
            "arrival", "06:15",
            "duration", "12h 55m",
            "fare", 650
        ),

        Map.of(
            "number", "12737",
            "name", "Goutami Express",
            "from", "KAKINADA",
            "to", "SECUNDERABAD",
            "departure", "19:00",
            "arrival", "07:10",
            "duration", "12h 10m",
            "fare", 590
        ),

        Map.of(
            "number", "12775",
            "name", "Cocanada Express",
            "from", "KAKINADA",
            "to", "VIJAYAWADA",
            "departure", "20:30",
            "arrival", "00:25",
            "duration", "3h 55m",
            "fare", 220
        )
    );

    // Search trains
    @GetMapping("/trains")
    public List<Map<String, Object>> searchTrains(
            @RequestParam String from,
            @RequestParam String to) {

        String source = from.trim().toUpperCase();
        String destination = to.trim().toUpperCase();

        return trains.stream()
            .filter(train ->
                train.get("from").equals(source)
                && train.get("to").equals(destination)
            )
            .toList();
    }

    // Book ticket
    @PostMapping("/bookings")
    public Map<String, Object> bookTicket(
            @RequestBody BookingRequest request) {

        if (request.passengerName() == null ||
            request.passengerName().isBlank() ||
            request.trainNumber() == null ||
            request.journeyDate() == null) {

            throw new IllegalArgumentException(
                "Please provide all booking details."
            );
        }

        String bookingId = "TTB-" +
            UUID.randomUUID().toString()
                .substring(0, 8).toUpperCase();

        Map<String, Object> response = new HashMap<>();

        response.put("bookingId", bookingId);
        response.put("passengerName", request.passengerName());
        response.put("trainNumber", request.trainNumber());
        response.put("journeyDate", request.journeyDate());
        response.put("status", "DEMO CONFIRMED");

        return response;
    }

    public record BookingRequest(
        String passengerName,
        String trainNumber,
        String journeyDate
    ) {}
}
