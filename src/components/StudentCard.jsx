import './StudentCard.css'

// Each card gets a small, deterministic rotation based on its id so the
// grid feels hand-arranged rather than mechanical.
function tiltFor(id) {
  const tilts = [-2.4, 1.6, -1.1, 2.2, -1.8, 1.2, -2.7, 1.9, -1.4, 2.4]
  return tilts[id % tilts.length]
}

export default function StudentCard({ student, index }) {
  const tilt = tiltFor(student.id)

  return (
    <article
      className="card"
      style={{ '--tilt': `${tilt}deg`, '--i': index }}
    >
      <div className="card__frame">
        <div className="card__photo">
          <img
            src={student.image}
            alt={student.name}
            loading="lazy"
            onError={(e) => {
              // graceful fallback if a placeholder service is unreachable
              e.currentTarget.style.display = 'none'
            }}
          />
          <span className="card__corner card__corner--tl" aria-hidden />
          <span className="card__corner card__corner--tr" aria-hidden />
          <span className="card__corner card__corner--bl" aria-hidden />
          <span className="card__corner card__corner--br" aria-hidden />
        </div>

        <div className="card__caption">
          <span className="card__index">№ {String(student.id).padStart(2, '0')}</span>
          <h3 className="card__name">{student.name}</h3>
          <span className={`card__tag card__tag--${student.gender}`}>
            {student.gender === 'boy' ? 'Ангийн хүү' : 'Ангийн охин'}
          </span>
        </div>
      </div>
    </article>
  )
}
