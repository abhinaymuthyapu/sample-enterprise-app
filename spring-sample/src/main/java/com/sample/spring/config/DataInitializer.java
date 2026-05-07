package com.sample.spring.config;

import com.sample.spring.model.Department;
import com.sample.spring.model.Employee;
import com.sample.spring.repository.DepartmentRepository;
import com.sample.spring.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(EmployeeRepository employeeRepository,
                                   DepartmentRepository departmentRepository) {
        return args -> {
            departmentRepository.save(new Department("Engineering", "Software Engineering Team", "Building A"));
            departmentRepository.save(new Department("Marketing", "Marketing and Sales Team", "Building B"));
            departmentRepository.save(new Department("HR", "Human Resources Department", "Building C"));

            employeeRepository.save(new Employee("John", "Doe", "john.doe@example.com", "Engineering", "Senior Developer"));
            employeeRepository.save(new Employee("Jane", "Smith", "jane.smith@example.com", "Engineering", "Tech Lead"));
            employeeRepository.save(new Employee("Bob", "Johnson", "bob.johnson@example.com", "Marketing", "Marketing Manager"));
            employeeRepository.save(new Employee("Alice", "Williams", "alice.williams@example.com", "HR", "HR Manager"));
            employeeRepository.save(new Employee("Charlie", "Brown", "charlie.brown@example.com", "Engineering", "Junior Developer"));
        };
    }
}
