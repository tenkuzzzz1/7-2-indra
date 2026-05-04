import { teacher } from '../data/students'
import './Teacher.css'

export default function Teacher() {
  return (
    <section id="teacher" className="teacher">
      <div className="container teacher__inner">
        <aside className="teacher__portrait reveal">
          <figure className="teacher__frame">
            <div className="teacher__photo">
              <img src={teacher.image} alt={teacher.name} loading="lazy" />
            </div>
            <span className="teacher__stamp" aria-hidden>
              <span>Хайрт<br/>багш</span>
            </span>
          </figure>
          <p className="teacher__credit script">Зураг · 7-2 анги, дөрөвдүгээр сарын сүүл</p>
        </aside>

        <div className="teacher__copy reveal">
          <p className="eyebrow">II бүлэг · Биднийг хариуцагч</p>

          <h2 className="teacher__title display">
            Биднийг бүгдийг <br/>
            <span className="script">хайрласан нэг багш</span>
          </h2>

          <div className="teacher__meta">
            <div>
              <span className="teacher__meta-label">Нэр</span>
              <span className="teacher__meta-value">{teacher.name}</span>
            </div>
            <div>
              <span className="teacher__meta-label">Үүрэг</span>
              <span className="teacher__meta-value">{teacher.title}</span>
            </div>
            <div>
              <span className="teacher__meta-label">Заадаг хичээл</span>
              <span className="teacher__meta-value">{teacher.subject}</span>
            </div>
            <div>
              <span className="teacher__meta-label">Багшилснаас хойш</span>
              <span className="teacher__meta-value">
                {teacher.yearsTeaching} жил
              </span>
            </div>
          </div>

          <blockquote className="teacher__bio">
            <span className="teacher__bio-mark" aria-hidden>“</span>
            <p>{teacher.bio}</p>
          </blockquote>

          <figure className="teacher__pullquote reveal" aria-label="Багшийн захиас">
            <span className="teacher__pullquote-mark" aria-hidden>“</span>
            <blockquote className="teacher__pullquote-text">
              Амжилт бол өдөр бүрийн хичээл зүтгэлийн үр дүн юм.
            </blockquote>
            <figcaption className="teacher__pullquote-caption">
              багшийн захиас · сурагчиддаа
            </figcaption>
          </figure>

          <div className="teacher__sign">
            <span className="teacher__sign-pre">— хайраар,</span>
            <span className="teacher__sign-name">{teacher.signature}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
