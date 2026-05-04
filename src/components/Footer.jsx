import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-mark">Д</span>
          <div>
            <p className="footer__brand-name display">Дурсамж · 7-2</p>
            <p className="footer__brand-sub">Манай ангийн дурсамжийн дэвтэр · VII боть, II бүлэг</p>
          </div>
        </div>

        <nav className="footer__links">
          <a href="#home"     onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }) }}>Нүүр</a>
          <a href="#students" onClick={(e) => { e.preventDefault(); document.getElementById('students')?.scrollIntoView({ behavior: 'smooth' }) }}>Сурагчид</a>
          <a href="#gallery"  onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }) }}>Зургийн сан</a>
          <a href="#teacher"  onClick={(e) => { e.preventDefault(); document.getElementById('teacher')?.scrollIntoView({ behavior: 'smooth' }) }}>Багш</a>
          <a href="#about"    onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}>Бидний тухай</a>
        </nav>

        <p className="footer__sign">
          Гар хийцтэй &nbsp;·&nbsp; бид хорин долуулаа &nbsp;·&nbsp; 2026 оны хавар
        </p>
      </div>
    </footer>
  )
}
