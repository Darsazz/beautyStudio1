import { useState } from "react";
import { masters } from "../../lib/mastersData";

function Masters({ onOpenBooking }) {
  const [selectedMaster, setSelectedMaster] = useState(null);

  return (
    <section className="masters" id="masters">
      <div className="services-label">
    НАШИ МАСТЕРА
  </div>

      <h2 className="section-title">
  Профессионалы своего дела
</h2>

      <div className="cards">
        {masters.map((master, index) => (
          <div className="card" key={master.name}>
            <div className={`card-image master-image-${index}`}>
              <img src={master.image} alt={master.name} />
            </div>

            <h3>{master.name}</h3>
            <h4>{master.position}</h4>

            {/* описание (массив строк) */}
            <p>
              {master.description.map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>

            <button
              className="more-btn"
              onClick={() => setSelectedMaster(master)}
            >
              Подробнее <span>→</span>
            </button>
          </div>
        ))}
      </div>

      {selectedMaster && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedMaster(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close"
              onClick={() => setSelectedMaster(null)}
            >
              ×
            </button>

            <div className="modal-content">
              <img
                src={selectedMaster.image}
                alt={selectedMaster.name}
              />

              <div className="modal-info">
                <div className="master-text">
                  <h2>{selectedMaster.name}</h2>
                  <h4 className="master-position">
                    {selectedMaster.position}
                  </h4>
                </div>

                <div className="master-info-blocks">

                <div className="info-item">
                  <img src={selectedMaster.icon1} alt="" className="info-icon" />
                  <p>{selectedMaster.experience}</p>
                </div>

                <div className="info-item">
                  <img src={selectedMaster.icon2} alt="" className="info-icon" />
                  <p>{selectedMaster.point1}</p>
                </div>

                <div className="info-item">
                  <img src={selectedMaster.icon3} alt="" className="info-icon" />
                  <p>{selectedMaster.point2}</p>
                </div>

              </div>
                <button
                  className="book-btn-modal"
                  onClick={() => {
                    setSelectedMaster(null);
                    onOpenBooking();
                  }}
                >
                  Записаться
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Masters;