package com.delivery.tracker.auth.config;

import com.delivery.tracker.auth.entity.UserCredential;
import com.delivery.tracker.auth.repository.UserCredentialRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserCredentialRepository repository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Create default users
            createUser(repository, passwordEncoder, "client", "password", "CLIENT");
            createUser(repository, passwordEncoder, "fournisseur", "password", "FOURNISSEUR");
            createUser(repository, passwordEncoder, "hub", "password", "HUB");
            createUser(repository, passwordEncoder, "agent", "password", "AGENT");
        };
    }

    private void createUser(UserCredentialRepository repository, PasswordEncoder passwordEncoder, String name,
            String password, String role) {
        if (repository.findByName(name).isEmpty()) {
            UserCredential user = new UserCredential();
            user.setName(name);
            user.setEmail(name + "@test.com");
            user.setPassword(passwordEncoder.encode(password));
            user.setRole(role);
            repository.save(user);
        }
    }
}
