package com.example.demo.Controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://127.0.0.1:9094")  // ✅ Optional CORS fix for root "/"
@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to Banking Management Application!";
    }
}
