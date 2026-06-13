function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="logo footer-logo">
          <span className="logo-beauty">Beauty</span>
          <span className="logo-studio">STUDIO</span>
        </div>

        <p className="footer-description">
          Маникюр, брови и ресницы<br />
          от профессионалов для вашей<br />
          неподражаемой красоты.
        </p>

        <div className="social-icons">
        <a href="https://instagram.com/beauty_studio" target="_blank" rel="noopener noreferrer">
          <img src="/instagram_footer.png" alt="Instagram" />
        </a>

        <a href="https://wa.me/77055627808" target="_blank" rel="noopener noreferrer">
          <img src="/whatsapp_footer.png" alt="WhatsApp" />
        </a>

        <a href="https://t.me/BeautyStudioBot" target="_blank" rel="noopener noreferrer">
          <img src="/telegram_footer.png" alt="Telegram" />
        </a>
      </div>

      <div className="footer-map">
  <h2>Мы на карте</h2>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d181.63450681425638!2d76.888694753442!3d43.2482338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836917f4215fa1%3A0x761f7b21499f2ccf!2sBeauty%20studio!5e0!3m2!1sru!2skz!4v1781097624342!5m2!1sru!2skz"
    width="600"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
  
</div>
      <div className="social-icons-right"id="contacts"> 
      <h2>Контакты</h2>

      <div className="contact-item">
        <img src="/adres.png" className="icon-address" />
        <span>г. Алматы, Ул. Абая 12</span>
      </div>

      <div className="contact-item">
        <img src="/phone.png" />
        <span>+7 (705) 562-78-08</span>
      </div>

      <div className="contact-item">
        <img src="/clock.png" />
        <span>Пн - Сб: 09:00 - 20:00</span>
      </div>
    </div>

        <p>© Beauty Studio 2026</p>
      </div>
    </footer>
  );
}

export default Footer;