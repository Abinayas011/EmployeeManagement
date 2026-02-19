import axios from 'axios';

const EMPLOYEE_BASE_URL = "http://localhost:8080/api/employees1";

class EmployeeService {

    // Get all employees
    getEmployees() {
        return axios.get(EMPLOYEE_BASE_URL);
    }

    // Create new employee
    createEmployee(employee) {
        return axios.post(EMPLOYEE_BASE_URL, employee);
    }

    // Get employee by ID
    getEmployeeById(employeeId) {
        return axios.get(EMPLOYEE_BASE_URL + '/' + employeeId);
    }

    // Update employee
    updateEmployee(employeeId, employee) {
        return axios.put(EMPLOYEE_BASE_URL + '/' + employeeId, employee);
    }

    // Delete employee
    deleteEmployee(employeeId) {
        return axios.delete(EMPLOYEE_BASE_URL + '/' + employeeId);
    }
}

export default new EmployeeService();
