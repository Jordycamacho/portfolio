package com.jordycamacho.portfolio.contact.aplication.dto.response;

public record ContactResponse(boolean ok, String message) {

    public static ContactResponse success() {
        return new ContactResponse(true, "Mensaje recibido. Te responderé lo antes posible.");
    }
}
