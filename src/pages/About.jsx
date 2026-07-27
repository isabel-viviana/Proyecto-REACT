//import React from 'react'
import "./About.css";

const About = () => {
  return (
    <section className="about-page">
      <h1>Acerca de Nosotros</h1>
      <p>
        Nuestra institución está comprometida con la formación integral de sus
        estudiantes, promoviendo la excelencia académica, la innovación y el
        desarrollo de competencias que contribuyan al crecimiento personal y
        profesional.
      </p>

      <div className="about-page__highlight">
        <h2>Misión</h2>
        <p>
          Formar ciudadanos íntegros mediante una educación de calidad, fomentando
          el pensamiento crítico, la responsabilidad, la ética y el uso de la
          tecnología para responder a las necesidades de la sociedad.
        </p>
      </div>

      <div className="about-page__highlight">
        <h2>Visión</h2>
        <p>
          Ser una institución reconocida por su liderazgo en educación, innovación
          y formación de profesionales competentes, capaces de enfrentar los
          desafíos del mundo actual con responsabilidad y compromiso social.
        </p>
      </div>
    </section>
  );
};

export default About