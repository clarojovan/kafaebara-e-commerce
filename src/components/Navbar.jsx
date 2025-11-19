import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from '../assets/kafaebara.png';

export default function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/login");

    };
    return (
        <nav className="navbar navbar-expand-lg px-4">
            <Link className="kafaebara navbar-brand" style={{color: '#01311F', fontWeight: '900', fontFamily: 'bartle, sans serif'}} to="/"><img src={logo} alt="Kafaebara Logo" className="kafaebara-logo m-3" style={{width: '30px'}}/>kafaebara</Link>          
            <div className="collapse navbar-collapse">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/products">Products</Link>
                    </li>
                    {!user ? (
                        <>
                    <li className="nav-item dropdown">
                        <Link className="nav-link" to="/login">Login</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/register">Register</Link>
                    </li>
                    </>
                    ) : (
                    <li className="nav-item">
                        <button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button>
                    </li>   
                    )}
                </ul>
            </div>
        </nav>      
    )
}