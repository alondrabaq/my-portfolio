import { NavLink } from "react-router"

export default function NavBar() {
    return (
        <nav className="navbar">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about" end>About</NavLink>
            <NavLink to="/projects" end>Projects</NavLink>
        </nav>
    );
}