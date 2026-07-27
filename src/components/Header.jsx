// Header: Sección hero principal de la institución
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        {/* Etiqueta destacada sobre el título */}
        <p className="header__eyebrow">Educación integral y tecnológica</p>
        <h1>SENA INSTITUTE</h1>
        <p>Formando líderes mediante una educación de calidad</p>
        {/* Botón de llamado a la acción */}
        <button>Conoce nuestros cursos</button>
      </div>
    </header>
  );
}

export default Header