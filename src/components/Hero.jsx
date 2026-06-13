function Hero({ onOpenBooking }) {
  return (
    <section className="hero" id="home">
  <div className="hero-content">
    <span className="hero-subtitle">
      КРАСОТА НАЧИНАЕТСЯ С ЗАБОТЫ О СЕБЕ 💗
    </span>

    <h1>
      Маникюр, брови
      <br />
      и ресницы
      <br />
      в одном месте
    </h1>

    <p>
      Профессиональные мастера, качественные материалы<br/>
      и уютная атмосфера для вашей красоты
    </p>
    

    <div className="hero-icons">

      <div className="icon-item">
        <img src="/public/woman-icon.png" alt="icon" />
        <p>Опытные <br/> мастера</p>
      </div>

      <div className="icon-item">
        <img src="/public/instruments-icon.png" alt="icon" />
        <p>Стерильные инструменты</p>
      </div>


      <div className="icon-item">
        <img src="/public/diamond-icon.png" alt="icon" />
        <p>Качественные материалы</p>
      </div>

      <div className="icon-item">
        <img src="/public/heart-icon.png" alt="icon" />
        <p>Уютная <br/>атмосфера</p>
      </div>

    </div>

    <div className="hero-buttons">
       <button
        className="pink-btn"
        onClick={() => {
          if (window.innerWidth <= 500) {
            document.getElementById("booking")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          } else {
            onOpenBooking();
          }
        }}
      >
        Онлайн запись
      </button>
        <button
  className="outline-btn"
  onClick={() =>
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    })
  }
>
  Смотреть услуги <span className="arrow">➜</span>
</button>
    </div>
  </div>
    </section>
  );
}

export default Hero;