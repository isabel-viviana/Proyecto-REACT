// TarjetaCurso: Componente reutilizable para mostrar la información de un curso
// Recibe 3 props: icono, nombre y descripcion
import "./TarjetaCurso.css";

const TarjetaCurso = ({ icono, nombre, descripcion }) => {
  return (
    <div className="tarjeta-curso">
      {/* Icono del curso dentro de un contenedor con gradiente */}
      <span className="tarjeta-curso__icono">{icono}</span>
      {/* Nombre del curso */}
      <h3 className="tarjeta-curso__nombre">{nombre}</h3>
      {/* Descripción breve del curso */}
      <p className="tarjeta-curso__descripcion">{descripcion}</p>
    </div>
  );
};

export default TarjetaCurso;
