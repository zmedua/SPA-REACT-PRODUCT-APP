import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    return(
        <nav className="navbar">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/admin">Admin Portal</NavLink>
        </nav>
    );
}






export default Navbar;