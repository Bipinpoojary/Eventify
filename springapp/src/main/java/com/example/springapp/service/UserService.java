package com.example.springapp.service;

import com.example.springapp.model.User;
import com.example.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) { this.repo = repo; }

    public List<User> getAllUsers() { return repo.findAll(); }

    public Optional<User> getUserById(Long id) { return repo.findById(id); }

    public Optional<User> getByEmail(String email) { return repo.findByEmailIgnoreCase(email); }

    public Optional<User> getByPhone(String phone) { return repo.findByPhone(phone); }

    public List<User> search(String name, String email, String phone) {
        String n = (name == null || name.isBlank()) ? null : name;
        String e = (email == null || email.isBlank()) ? null : email;
        String p = (phone == null || phone.isBlank()) ? null : phone;
        return repo.search(n, e, p);
    }

    public User createUser(User user) { return repo.save(user); }

    public User updateUser(User user) { return repo.save(user); }

    public void deleteUser(Long id) { repo.deleteById(id); }
}
