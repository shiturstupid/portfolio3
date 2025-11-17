// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">Zoha Azizi</NavLink>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/projects">Projects</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
      <ThemeToggle />   {/* 🌸❄️🍂 button cycles themes */}
    </nav>
  );
}

