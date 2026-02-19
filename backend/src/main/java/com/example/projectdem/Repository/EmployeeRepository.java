package com.example.projectdem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.projectdem.tables.Employee;


public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}
