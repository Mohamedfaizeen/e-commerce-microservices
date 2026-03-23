package com.ecommerce.orderservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class AppConfig {

    // RestTemplate is Spring's HTTP client
    // We use it to make calls from Order Service to Product Service
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}