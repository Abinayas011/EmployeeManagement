package com.example.projectdem.Service.imp;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.projectdem.Repository.EmployeeRepository;
import com.example.projectdem.Service.EmployeeService;
import com.example.projectdem.tables.Employee;

@Service
public class EmployeeServiceImplementation implements EmployeeService {

    @Autowired
    private EmployeeRepository es;

    
    @Override
    public Employee saveEmployee(Employee employee) {
        return es.save(employee);
    }

    
    @Override
    public List<Employee> getAllEmployees() {
        return es.findAll();
    }

    
    @Override
    public Employee getEmployeeById(long id) {
        return es.findById(id)
                .orElseThrow(() -> new ArithmeticException("Employee not found with id: " + id));
    }

   
    @Override
    public Employee updateEmployee(Employee employee, long id) {

        
        Employee existingEmployee = es.findById(id)
                .orElseThrow(() -> new ArithmeticException("Employee not found with id: " + id));

        existingEmployee.setFirstName(employee.getFirstName());
        existingEmployee.setLastName(employee.getLastName());
        existingEmployee.setEmail(employee.getEmail());

      
        es.save(existingEmployee);

        return existingEmployee;
    }

    
    @Override
    public void deleteEmployee(long id) {

        
        es.findById(id)
                .orElseThrow(() -> new ArithmeticException("Employee not found with id: " + id));

        es.deleteById(id);
    }
}
