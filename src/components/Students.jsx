import { useMemo, useState } from 'react'
import { students } from '../data/students'
import StudentCard from './StudentCard'
import './Students.css'

// Шүүлтүүрийн товчлуурууд — текстээ ЭНД засаарай.
const filters = [
  { id: 'all',  label: 'Бүгд',     count: students.length },
  { id: 'boy',  label: 'Хөвгүүд',  count: students.filter((s) => s.gender === 'boy').length },
  { id: 'girl', label: 'Охид',     count: students.filter((s) => s.gender === 'girl').length },
]

export default function Students() {
  const [filter, setFilter] = useState('all')

  const visible = useMemo(() => {
    if (filter === 'all') return students
    return students.filter((s) => s.gender === filter)
  }, [filter])

  return (
    <section id="students" className="students">
      <div className="container">
        <header className="students__head reveal">
          <p className="eyebrow">I бүлэг · Нүүр царайнууд</p>
          <h2 className="students__title display">
            Хорин долоон&nbsp;<span className="script">ангийн нөхөд</span>,
            <br />
            нэг хамтын хавар.
          </h2>
          <p className="students__lede">
            Дуу чимээтэй, чимээгүй, үргэлж хоцордог, түрүүлж дуусгадаг — анги
            дотроо хүн нэг бүрийнхээ нүүр царайг бид нэг газар цуглуулсан.
            Зөвхөн манайхаас өөр хэн ч уншиж үзэхгүй жижигхэн дэвтэр.
          </p>
          <p className="students__lede">
            Мөнгөнтулга болон Энхсондор бол манай ангийн дарга.
          </p>
        </header>

        <div className="students__controls reveal">
          <div className="students__filters" role="tablist" aria-label="Сурагчдын шүүлтүүр">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`students__filter ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                <span>{f.label}</span>
                <span className="students__filter-count">{f.count}</span>
              </button>
            ))}
          </div>
          <span className="students__count">
            <em>{visible.length}</em> харагдаж байна
          </span>
        </div>

        <div className="students__grid">
          {visible.map((student, i) => (
            <StudentCard
              key={student.id}
              student={student}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
