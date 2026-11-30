import { House, Info } from "lucide-react";
import { NavLink } from "react-router";
import styles from "./Navbar.module.css";

function Navbar() {
    return (
        <nav className="flex flex-col gap-4 p-8 w-1/6 border-r">
            <NavLink className={styles.NavLink} to="/" end>
                <House />
                Home
            </NavLink>
            <NavLink className={styles.NavLink} to="/about">
                <Info />
                About
            </NavLink>
        </nav>
    );
}

export default Navbar;