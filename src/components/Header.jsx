function Header({ onOpenBooking }) {
  return (
    <header className="header">
    <div className="logo">
        <span className="logo-beauty">Beauty</span>
        <span className="logo-studio">STUDIO</span>
    </div>

      <nav>
        <a href="#home">Главная</a>
        <a href="#services">Услуги</a>
        <a href="#masters">Мастера</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <button
      className="book-btn"
      onClick={onOpenBooking}
    >
      Записаться онлайн
    </button>
    </header>
  );
}

export default Header;