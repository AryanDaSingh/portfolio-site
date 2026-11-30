import { NavLink } from "react-router";

function Navbar() {
    return (
        <nav>
            <NavLink to="/" end>
                Home
            </NavLink>
        </nav>
    );
}

export default Navbar;