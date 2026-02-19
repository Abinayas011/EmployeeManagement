import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeService from "../Services/EmployeeService";

const ViewEmployee = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({});

    useEffect(() => {
        EmployeeService.getEmployeeById(id)
            .then((res) => {
                setEmployee(res.data);
            })
            .catch((err) => console.log(err));
    }, [id]);

    return (
        <div className="card" style={{ width: "18rem", marginTop: "4rem", marginLeft: "auto", marginRight: "auto" }}>
            
            <img 
                className="card-img-top" 
                style={{ border: "2px solid black" }} 
                src="https://via.placeholder.com/150" 
                alt="Employee"
            />

            <div className="card-body">
                <h5 className="card-title">Employee Details</h5>

                <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                        First Name: {employee.firstName}
                    </li>
                    <li className="list-group-item">
                        Last Name: {employee.lastName}
                    </li>
                    <li className="list-group-item">
                        Email: {employee.email}
                    </li>
                </ul>

                <button 
                    onClick={() => navigate("/")} 
                    className="btn btn-primary mt-3"
                >
                    Back
                </button>
            </div>
        </div>
    );
};

export default ViewEmployee;
