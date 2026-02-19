import { Link } from "react-router-dom";
import "../App.css";

const HeaderComponent = () => {
    return (
        <header className="header bg-dark">
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div>
                    <Link to="/" className="navbar-brand">
                        Employee Management App
                    </Link>
                </div>

                <div>
                    <Link to="/add-employee/-1" className="navbar-brand">
                        Add an Employee
                    </Link>
                </div>
            </nav>
        </header>
    );
}

export default HeaderComponent;
