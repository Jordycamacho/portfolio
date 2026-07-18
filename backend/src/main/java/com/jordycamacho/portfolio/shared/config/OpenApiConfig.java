package com.jordycamacho.portfolio.shared.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI portfolioOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Portfolio API — Jordy Camacho")
                .description("API que alimenta el portafolio: proyectos, casos de estudio, contacto y analítica.")
                .version("0.1.0")
                .contact(new Contact().name("Jordy Camacho").url("https://jordycamacho.dev"))
                .license(new License().name("MIT")));
    }
}
