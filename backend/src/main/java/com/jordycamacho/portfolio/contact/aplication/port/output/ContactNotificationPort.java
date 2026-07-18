package com.jordycamacho.portfolio.contact.aplication.port.output;

import com.jordycamacho.portfolio.contact.domain.model.ContactMessage;

public interface ContactNotificationPort {
    void notifyNewMessage(ContactMessage message);
}
