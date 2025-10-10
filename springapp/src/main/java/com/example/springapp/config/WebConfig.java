package com.example.springapp.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:4200",  // Angular dev server
                    "http://localhost:4201",  // Alternative Angular dev port
                    "http://localhost:4202",  // Alternative Angular dev port
                    "http://localhost:4203",  // Alternative Angular dev port
                    "http://localhost:4204",  // Alternative Angular dev port
                    "http://localhost:4205",  // Alternative Angular dev port
                    "http://localhost:4206",  // Alternative Angular dev port
                    "http://localhost:4207",  // Alternative Angular dev port
                    "https://yourfrontend.com",  // Production frontend URL
                    "https://www.yourfrontend.com"  // Production frontend URL with www
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600); // Cache preflight response for 1 hour
    }
}

