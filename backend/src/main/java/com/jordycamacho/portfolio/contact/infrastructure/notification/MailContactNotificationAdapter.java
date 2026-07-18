package com.jordycamacho.portfolio.contact.infrastructure.notification;

import com.jordycamacho.portfolio.contact.aplication.port.output.ContactNotificationPort;
import com.jordycamacho.portfolio.contact.domain.model.ContactMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

/**
 * Envía un correo al administrador cuando llega un nuevo mensaje de contacto.
 * Usa el mismo proveedor SMTP (Resend) ya configurado para JnobFit.
 */
@Component
@Slf4j
public class MailContactNotificationAdapter implements ContactNotificationPort {

    private final JavaMailSender mailSender;
    private final String fromAddress;
    private final String adminEmail;

    public MailContactNotificationAdapter(
            JavaMailSender mailSender,
            @Value("${app.contact.mail-from}") String fromAddress,
            @Value("${app.contact.admin-email}") String adminEmail) {
        this.mailSender = mailSender;
        this.fromAddress = fromAddress;
        this.adminEmail = adminEmail;
    }

    @Override
    public void notifyNewMessage(ContactMessage message) {
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setFrom(fromAddress);
        mail.setTo(adminEmail);
        mail.setReplyTo(message.email());
        mail.setSubject("Nuevo contacto desde el portafolio — " + message.name());
        mail.setText(buildBody(message));
        mailSender.send(mail);
        log.info("CONTACT_MAIL_SENT | to={} | from={}", adminEmail, message.email());
    }

    private String buildBody(ContactMessage m) {
        return """
                Nuevo mensaje de contacto:

                Nombre:   %s
                Email:    %s
                Empresa:  %s

                Mensaje:
                %s

                ──────────────
                IP: %s
                User-Agent: %s
                """.formatted(
                m.name(),
                m.email(),
                m.company() != null ? m.company() : "—",
                m.message(),
                m.sourceIp() != null ? m.sourceIp() : "—",
                m.userAgent() != null ? m.userAgent() : "—");
    }
}
