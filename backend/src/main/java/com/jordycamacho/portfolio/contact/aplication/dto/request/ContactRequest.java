package com.jordycamacho.portfolio.contact.aplication.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ContactRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(max = 120, message = "El nombre es demasiado largo")
    private String name;

    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El email no es válido")
    @Size(max = 180)
    private String email;

    @Size(max = 120)
    private String company;

    @NotBlank(message = "El mensaje es obligatorio")
    @Size(min = 10, max = 4000, message = "El mensaje debe tener entre 10 y 4000 caracteres")
    private String message;

    /** Campo trampa anti-spam: debe llegar vacío (los bots lo rellenan). */
    @Size(max = 0, message = "Spam detectado")
    private String website;
}
