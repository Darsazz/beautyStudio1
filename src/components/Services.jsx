const services = [
  {
    title: "Маникюр",
    text: [
      "Классический, аппаратный,",
      "покрытие гель-лаком и дизайн",
      "ногтей."
    ],
    image: "/public/manicure1.jpg",
  },
  {
    title: "Брови",
    text: [
      "Коррекция, окрашение,",
      "ламинирование бровей",
      "и архитектура."
    ],
    image: "/public/brows.jpg",
  },
  {
    title: "Ресницы",
    text: [
      "Ламинирование, наращивание",
      "классика, 2D, 3D и снятие",
      "ресниц."
    ],
    image: "/public/lashes.jpg",
  },
];
function Services() {

  
  return (
    <section className="services" id="services">

      <div className="services-label">
        НАШИ УСЛУГИ
      </div>

      <h2 className="services-title-pc">
        Мы подчеркнём вашу красоту
      </h2>
      <h2 className="services-title-mobile">
        Мы подчеркнём <br />
        вашу красоту
      </h2>

      <div className="cards">
        {services.map((service) => (
          <div className="card" key={service.title}>
  <div className="card-image">
    <img src={service.image} alt={service.title} />
  </div>

  <div className="card-info">
    <h3>{service.title}</h3>

    <p>
      {service.text.map((line, i) => (
        <span key={i}>
          {line}
          <br />
        </span>
      ))}
    </p>
  </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Services;