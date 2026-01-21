package com.david.app.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
// Eliminamos @CrossOrigin porque ya está configurado en SecurityConfig
public class TestController {

    @GetMapping
    public String test() {
        return "¡El backend está funcionando correctamente!";
    }
}