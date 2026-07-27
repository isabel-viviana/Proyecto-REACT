// Navbar: Barra de navegación con enlaces a cada página
// Se usa NavLink en vez de Link para resaltar el enlace activo automáticamente
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo / Marca de la institución */}
      <div className="navbar__brand">
        <span className="navbar__brand-mark">SENA</span>
        <span className="navbar__brand-text">Institución Educativa</span>
      </div>

      {/* Menú de navegación — NavLink agrega la clase "active" al enlace de la ruta actual */}
      <ul className="navbar__menu">
        <li>
          <NavLink to="/">Inicio</NavLink>
        </li>
        <li>
          <NavLink to="/acercade">Acerca de</NavLink>
        </li>
        <li>
          <NavLink to="/cursos">Cursos</NavLink>
        </li>
        <li>
          <NavLink to="/contacto">Contacto</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar