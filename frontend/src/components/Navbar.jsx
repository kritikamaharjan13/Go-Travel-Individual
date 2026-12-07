import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("admin");
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="logo">
          <NavLink to="/dashboard">Go Travel</NavLink>
        </div>

        <nav>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
          <a href="#weather">Weather</a>
          <a href="#map">Destinations</a>
          <a href="#categories">Categories</a>
        </nav>

        <button onClick={handleLogout} className="logout">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
