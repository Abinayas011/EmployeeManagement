import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../Services/EmployeeService";

const ListEmployee = () => {

    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);

    // Load employees
    useEffect(() => {
        EmployeeService.getEmployees()
            .then((res) => {
                setEmployees(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    // Edit employee
    const editEmployee = (employeeId) => {
        navigate(`/add-employee/${employeeId}`);
    };

    // Delete employee
    const deleteEmployee = (employeeId) => {
        EmployeeService.deleteEmployee(employeeId).then(() => {
            setEmployees(
                employees.filter(emp => emp.id !== employeeId)
            );
        });
    };

    // View employee
    const viewEmployee = (employeeId) => {
        navigate(`/view-employee/${employeeId}`);
    };

    return (
        <div className="container">
            <h2 className="text-center">Employees</h2>

            <div className="row">
                <table className="table table-striped table-bordered">
                    <thead>
                        <tr>
                            <th>Employee First Name</th>
                            <th>Employee Last Name</th>
                            <th>Employee Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.firstName}</td>
                                    <td>{employee.lastName}</td>
                                    <td>{employee.email}</td>
                                    <td>
                                        <button
                                            className="btn btn-info"
                                            onClick={() => editEmployee(employee.id)}
                                        >
                                            Update
                                        </button>

                                        <button
                                            className="btn btn-danger mx-2"
                                            onClick={() => deleteEmployee(employee.id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => viewEmployee(employee.id)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default ListEmployee;
