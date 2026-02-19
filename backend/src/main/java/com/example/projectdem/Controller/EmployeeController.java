package com.example.projectdem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.projectdem.tables.Employee;
import com.example.projectdem.Service.EmployeeService;

@CrossOrigin(origins = "http://localhost:3000/")
@RestController
@RequestMapping("/api/employees1")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    
    @PostMapping
    public ResponseEntity<Employee> saveEmployee(@RequestBody Employee employee) {
        return new ResponseEntity<>(
                employeeService.saveEmployee(employee),
                HttpStatus.CREATED
        );
    }

    
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    
    @GetMapping("{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable("id") long employeeId) {
        return new ResponseEntity<>(
                employeeService.getEmployeeById(employeeId),
                HttpStatus.OK
        );
    }

    
    @PutMapping("{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable("id") long employeeId,
            @RequestBody Employee employee) {

        return new ResponseEntity<>(
                employeeService.updateEmployee(employee, employeeId),
                HttpStatus.OK
        );
    }

   
    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable("id") long employeeId) {

        employeeService.deleteEmployee(employeeId);

        return new ResponseEntity<>(
                "Employee deleted successfully!",
                HttpStatus.OK
        );
    }
}
