import { House, Info } from "lucide-react";
import { NavLink } from "react-router";
import styles from "./Navbar.module.css";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
    return (
        <nav className="flex flex-col p-8 min-w-55 shrink-0 border-r">
            <NavLink className="pb-8 text-3xl" to="/">PLACEHOLDER</NavLink>
            <div className="flex flex-col gap-4">
                <NavLink className={styles.NavLink} to="/" end>
                    <House />
                    Home
                </NavLink>
                <NavLink className={styles.NavLink} to="/about">
                    <Info />
                    About
                </NavLink>
                <ThemeToggle />
            </div>
        </nav>
    );
}

export default Navbar;