import { heroImage } from '../data/students'
import './Home.css'

export default function Home() {
  return (
    <section id="home" className="home">
      {/* арын чимэглэлийн тэмдэгүүд */}
      <span className="home__ornament home__ornament--star" aria-hidden>✦</span>
      <span className="home__ornament home__ornament--asterisk" aria-hidden>❋</span>
      <span className="home__ornament home__ornament--diamond" aria-hidden>◆</span>

      <div className="container home__inner">
        <div className="home__copy reveal">
          <p className="eyebrow">Дурсамжийн дэвтэр · VII боть · II бүлэг</p>

          <h1 className="home__title display">
            Манай ангийн
            <span className="home__title-script">дурсамжууд</span>
          </h1>

          <p className="home__welcome script">
            Манай ангийн дурсамжийн вэб сайтад тавтай морил!
          </p>

          <p className="home__lede">
            Нэгэн жилийн нүүр царай, инээд хөөр, ангийн өрөөний агшинуудыг
            нэгтгэсэн жижигхэн дэвтэр — олон жилийн дараа ч бид өөрсдийгөө
            хэн байсныг тод санахын тулд.
          </p>

          <div className="home__meta">
            <div className="home__meta-item">
              <span className="home__meta-num display">27</span>
              <span className="home__meta-label">сурагч</span>
            </div>
            <div className="home__meta-rule" />
            <div className="home__meta-item">
              <span className="home__meta-num display">01</span>
              <span className="home__meta-label">багш</span>
            </div>
            <div className="home__meta-rule" />
            <div className="home__meta-item">
              <span className="home__meta-num display">7-2</span>
              <span className="home__meta-label">анги</span>
            </div>
          </div>

          <div className="home__cta-row">
            <a href="#students" className="btn btn--primary"
               onClick={(e) => { e.preventDefault(); document.getElementById('students')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Ангитайгаа танилцах <span aria-hidden>→</span>
            </a>
            <a href="#gallery" className="btn btn--ghost"
               onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Зургийн дэвтрийг нээх
            </a>
          </div>
        </div>

        {/* hero polaroid + арын зураг */}
        <div className="home__hero reveal">
          <div className="home__polaroid home__polaroid--back" aria-hidden>
            <div className="home__polaroid-inner" />
          </div>

          <figure className="home__polaroid home__polaroid--main">
            <div className="home__polaroid-inner">
              <img src={heroImage} alt="Манай анги хамтдаа" loading="eager" />
              <span className="home__tape home__tape--tl" aria-hidden />
              <span className="home__tape home__tape--br" aria-hidden />
            </div>
            <figcaption className="home__caption">
              <span className="script">— Бүгдээрээ, манай 7-2 —</span>
              <span className="home__date">28 · 04 · 2026</span>
            </figcaption>
          </figure>

          <span className="home__sticker" aria-hidden>
            <span className="home__sticker-text">манай<br />он</span>
          </span>
        </div>
      </div>

      {/* гүйж буй текст */}
      <div className="home__marquee" aria-hidden>
        <div className="home__marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="home__marquee-row">
              <span>инээд хөөр</span><em>✦</em>
              <span>шохойн тоос</span><em>✦</em>
              <span>аяллууд</span><em>✦</em>
              <span>зээлсэн үзэг</span><em>✦</em>
              <span>сүүлчийн хонх</span><em>✦</em>
              <span>хаврын бороо</span><em>✦</em>
              <span>хамтын зураг</span><em>✦</em>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
