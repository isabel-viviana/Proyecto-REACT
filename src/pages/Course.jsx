import "./Course.css";
import TarjetaCurso from "../components/TarjetaCurso";

const cursos = [
  {
    icono: "💻",
    nombre: "Desarrollo de Software",
    descripcion:
      "Aprende a diseñar, desarrollar y mantener aplicaciones de software utilizando lenguajes y metodologías modernas.",
  },
  {
    icono: "🌐",
    nombre: "Diseño y Desarrollo Web",
    descripcion:
      "Domina las tecnologías front-end y back-end para crear sitios web responsivos y aplicaciones web dinámicas.",
  },
  {
    icono: "🗄️",
    nombre: "Bases de Datos",
    descripcion:
      "Gestiona, administra y optimiza sistemas de bases de datos relacionales y no relacionales.",
  },
  {
    icono: "📱",
    nombre: "Desarrollo de Aplicaciones Móviles",
    descripcion:
      "Crea aplicaciones nativas y multiplataforma para dispositivos iOS y Android.",
  },
  {
    icono: "🤖",
    nombre: "Inteligencia Artificial",
    descripcion:
      "Explora el aprendizaje automático, redes neuronales y procesamiento de lenguaje natural.",
  },
  {
    icono: "🔐",
    nombre: "Ciberseguridad",
    descripcion:
      "Protege sistemas y redes mediante técnicas de seguridad informática, análisis de vulnerabilidades y ethical hacking.",
  },
];

const Course = () => {
  return (
    <section className="course-page">
      <h1>Cursos</h1>

      <p>
        Ofrecemos programas de formación diseñados para desarrollar competencias
        académicas, técnicas y profesionales que respondan a las necesidades del
        entorno laboral y al crecimiento personal de nuestros estudiantes.
      </p>

      <h2>Oferta Académica</h2>
      <div className="course-page__grid">
        {cursos.map((curso, index) => (
          <TarjetaCurso
            key={index}
            icono={curso.icono}
            nombre={curso.nombre}
            descripcion={curso.descripcion}
          />
        ))}
      </div>

      <h2>Metodología</h2>
      <p>
        Nuestros cursos combinan teoría y práctica mediante proyectos reales,
        actividades colaborativas y el uso de herramientas tecnológicas que
        fortalecen el aprendizaje de los estudiantes.
      </p>

      <h2>Beneficios</h2>
      <ul className="course-page__list">
        <li>✔ Formación con enfoque práctico.</li>
        <li>✔ Docentes con experiencia profesional.</li>
        <li>✔ Material de apoyo actualizado.</li>
        <li>✔ Certificación al finalizar el curso.</li>
      </ul>
    </section>
  );
};

export default Course;