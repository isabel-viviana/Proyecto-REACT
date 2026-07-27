// Layout: Componente que define la estructura general de todas las páginas
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom"; // Outlet renderiza la página hija según la ruta
import "./Layout.css";

const Layout = () => {
  return (
    <div className="layout-shell">
      {/* Sección hero con título y llamado a la acción */}
      <Header />

      {/* Barra de navegación con enlaces usando NavLink */}
      <Navbar />

      {/* Contenido principal: aquí se renderiza la página según la ruta activa */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Pie de página con información institucional */}
      <Footer />
    </div>
  );
};

export default Layout;