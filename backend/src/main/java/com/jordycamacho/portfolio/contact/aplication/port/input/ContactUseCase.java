package com.jordycamacho.portfolio.contact.aplication.port.input;

import com.jordycamacho.portfolio.contact.aplication.dto.request.ContactRequest;
import com.jordycamacho.portfolio.contact.aplication.dto.response.ContactResponse;

public interface ContactUseCase {
    ContactResponse submit(ContactRequest request, String sourceIp, String userAgent);
}
