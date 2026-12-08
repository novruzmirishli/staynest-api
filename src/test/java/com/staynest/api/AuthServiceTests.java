package com.staynest.api;

import com.staynest.api.dto.LoginRequest;
import com.staynest.api.dto.RegisterRequest;
import com.staynest.api.model.User;
import com.staynest.api.repository.UserRepository;
import com.staynest.api.security.JwtService;
import com.staynest.api.service.AuthService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTests {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;

    @BeforeEach
    void setUp() {
        registerRequest = new RegisterRequest();
        registerRequest.setFullName("Test Customer");
        registerRequest.setEmail("customer@test.com");
        registerRequest.setPassword("Customer123!");
        registerRequest.setRole("CUSTOMER");

        loginRequest = new LoginRequest();
        loginRequest.setEmail("customer@test.com");
        loginRequest.setPassword("Customer123!");
    }

    @Test
    void registerCustomerSuccessfully() {
        when(userRepository.existsByEmail("customer@test.com"))
                .thenReturn(false);
        when(passwordEncoder.encode("Customer123!"))
                .thenReturn("hashed-password");
        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        User result = authService.register(registerRequest);

        assertEquals("Test Customer", result.getFullName());
        assertEquals("customer@test.com", result.getEmail());
        assertEquals("CUSTOMER", result.getRole());
        assertEquals("hashed-password", result.getPasswordHash());

        verify(userRepository).save(any(User.class));
    }

    @Test
    void registerOwnerSuccessfully() {
        registerRequest.setRole("OWNER");

        when(userRepository.existsByEmail("customer@test.com"))
                .thenReturn(false);
        when(passwordEncoder.encode("Customer123!"))
                .thenReturn("hashed-password");
        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        User result = authService.register(registerRequest);

        assertEquals("OWNER", result.getRole());
    }

    @Test
    void registrationRejectsDuplicateEmail() {
        when(userRepository.existsByEmail("customer@test.com"))
                .thenReturn(true);

        assertThrows(
                IllegalArgumentException.class,
                () -> authService.register(registerRequest)
        );

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void registrationRejectsAdminRole() {
        registerRequest.setRole("ADMIN");

        when(userRepository.existsByEmail("customer@test.com"))
                .thenReturn(false);

        assertThrows(
                IllegalArgumentException.class,
                () -> authService.register(registerRequest)
        );

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void loginSuccessfully() {
        User user = new User();
        user.setId(1L);
        user.setEmail("customer@test.com");
        user.setPasswordHash("hashed-password");
        user.setRole("CUSTOMER");

        when(userRepository.findByEmail("customer@test.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("Customer123!", "hashed-password"))
                .thenReturn(true);
        when(jwtService.generateToken(1L, "customer@test.com", "CUSTOMER"))
                .thenReturn("test-jwt-token");

        String token = authService.login(loginRequest);

        assertEquals("test-jwt-token", token);
    }

    @Test
    void loginRejectsIncorrectPassword() {
        User user = new User();
        user.setId(1L);
        user.setEmail("customer@test.com");
        user.setPasswordHash("hashed-password");

        when(userRepository.findByEmail("customer@test.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("Customer123!", "hashed-password"))
                .thenReturn(false);

        assertThrows(
                IllegalArgumentException.class,
                () -> authService.login(loginRequest)
        );
    }

    @Test
    void loginRejectsUnknownEmail() {
        when(userRepository.findByEmail("customer@test.com"))
                .thenReturn(Optional.empty());

        assertThrows(
                IllegalArgumentException.class,
                () -> authService.login(loginRequest)
        );
    }
}
