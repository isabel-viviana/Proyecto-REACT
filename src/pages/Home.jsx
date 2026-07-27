//import React from 'react'
import "./Home.css";

const home = () => {
  return (
    <section className="home-page">
      <div className="home-page__intro">
        <h1>Inicio</h1>
        <p>Bienvenidos a nuestra aplicación institucional.</p>
        <p>
          Formamos estudiantes con excelencia académica, valores éticos y
          compromiso social, preparándolos para afrontar los retos del mundo
          actual mediante una educación de calidad.
        </p>
      </div>

      <h2>Nuestro compromiso</h2>
      <p>
        Brindar un ambiente de aprendizaje inclusivo e innovador, donde los
        estudiantes desarrollen habilidades académicas, tecnológicas y humanas
        que contribuyan a su crecimiento integral.
      </p>

      <h2>¿Qué encontrarás?</h2>
      <ul className="home-page__list">
        <li>📚 Programas académicos de calidad.</li>
        <li>👨‍🏫 Docentes altamente capacitados.</li>
        <li>💻 Espacios para el aprendizaje tecnológico.</li>
        <li>🎓 Formación basada en valores y liderazgo.</li>
        <li>🤝 Actividades culturales, deportivas y de bienestar.</li>
      </ul>

      <h2>Mensaje de bienvenida</h2>
      <p>
        Nos alegra contar con tu visita. Te invitamos a conocer nuestra
        institución, descubrir nuestra oferta educativa y ser parte de una
        comunidad comprometida con la innovación, el conocimiento y la
        formación de ciudadanos íntegros.
      </p>
    </section>
  );
};

export default home