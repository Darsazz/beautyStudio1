function Stats() {
  return (
    <section className="stats">
      <div className="stats-card">

        <div className="stats-item">
          <img src="/public/people.png" alt="clients" className="big-icon" />
          <div className="text">
            <h2>1500+</h2>
            <p>Довольных клиентов</p>
          </div>
        </div>

        <div className="stats-item">
          <img src="/public/star.png" alt="experience" className="big-icon" />
          <div className="text">
            <h2>5 лет</h2>
            <p>Опыт работы</p>
          </div>
        </div>

        <div className="stats-item shift-right">
          <img src="/heart-icon.png" alt="reviews" />
          <div className="text">
            <h2>98%</h2>
            <p>Положительных отзывов</p>
          </div>
        </div>

        <div className="stats-item">
          <img src="/public/medal.png" alt="premium" className="big-icon" />
          <div className="text">
            <h2>Премиум</h2>
            <p>Качество материалов</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Stats;