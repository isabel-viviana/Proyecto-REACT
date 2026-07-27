// Footer: Pie de página con información institucional, enlaces y contacto
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Sección: Descripción de la institución */}
      <div className="footer__section">
        <h3>SENA</h3>
        <p>Formando profesionales para el futuro.</p>
      </div>

      {/* Sección: Enlaces rápidos de navegación */}
      <div className="footer__section">
        <h4>Enlaces</h4>
        <p>Inicio</p>
        <p>Acerca de</p>
        <p>Cursos</p>
        <p>Contacto</p>
      </div>

      {/* Sección: Datos de contacto */}
      <div className="footer__section">
        <h4>Contacto</h4>
        <p>Popayán, Cauca - Colombia</p>
        <p>Teléfono: +57 123 456 7890</p>
        <p>sena@gmail.com</p>
      </div>

      {/* Barra inferior con derechos reservados */}
      <div className="footer__bottom">
        <hr />
        <p>© 2026 SENA. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer