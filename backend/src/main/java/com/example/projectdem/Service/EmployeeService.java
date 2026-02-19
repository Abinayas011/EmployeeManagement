package com.example.projectdem.Service;

import java.util.List;
import com.example.projectdem.tables.Employee;

public interface EmployeeService {

    
    Employee saveEmployee(Employee employee);

    
    List<Employee> getAllEmployees();

    
    Employee getEmployeeById(long id);

    
    Employee updateEmployee(Employee employee, long id);

    
    void deleteEmployee(long id);
}
