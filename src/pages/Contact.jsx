//import React from 'react'
import "./Contact.css";

const contact = () => {
  return (
    <section className="contact-page">
      <h1>Contacto</h1>
      <p>
        Estamos comprometidos con brindar una atención oportuna a estudiantes,
        aspirantes y visitantes. Si tienes alguna inquietud o deseas obtener
        más información sobre nuestros programas académicos, puedes comunicarte
        con nosotros a través de los siguientes medios.
      </p>

      <div className="contact-page__card">
        <h2>Información de Contacto</h2>
        <p><strong>📍 Dirección:</strong> Calle 10 #15-20, Popayán, Cauca</p>
        <p><strong>📞 Teléfono:</strong> (+57) 602 123 4567</p>
        <p><strong>📧 Correo:</strong> contacto@institucion.edu.co</p>
        <p><strong>🕒 Horario de atención:</strong> Lunes a Viernes, 8:00 a.m. - 5:00 p.m.</p>
      </div>

      <div className="contact-page__card">
        <h2>Nuestro compromiso</h2>
        <p>
          Trabajamos para ofrecer una atención de calidad, resolviendo las
          consultas de manera eficiente y brindando el acompañamiento necesario a
          nuestra comunidad educativa.
        </p>
        <p>¡Será un gusto atenderte y ayudarte en lo que necesites!</p>
      </div>
    </section>
  );
};

export default contact