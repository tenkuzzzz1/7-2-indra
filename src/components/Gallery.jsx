import { useState } from 'react'
import { galleryImages, allGalleryImages } from '../data/students'
import './Gallery.css'

// Зургийн ангилалын товчлуурууд — текстээ ЭНД засаарай.
const categories = [
  { id: 'all',         label: 'Бүгд',           accent: 'ink' },
  { id: 'classGroup',  label: 'Бүх анги',       accent: 'terracotta' },
  { id: 'boys',        label: 'Хөвгүүд',        accent: 'sage' },
  { id: 'girls',       label: 'Охид',           accent: 'plum' },
  { id: 'withTeacher', label: 'Багштайгаа',     accent: 'gold' },
]

const counts = {
  all: allGalleryImages.length,
  classGroup: galleryImages.classGroup.length,
  boys: galleryImages.boys.length,
  girls: galleryImages.girls.length,
  withTeacher: galleryImages.withTeacher.length,
}

export default function Gallery() {
  const [active, setActive] = useState('all')
  const photos = active === 'all' ? allGalleryImages : galleryImages[active] || []
  const isAll = active === 'all'

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <header className="gallery__head reveal">
          <p className="eyebrow">III бүлэг · Зургийн сан</p>
          <h2 className="gallery__title display">
            Энэ жилийг даван туулсан <br/>
            <span className="script">ангийн зургууд.</span>
          </h2>
          <p className="gallery__lede">
            Шүүгээний хана дээр наасан зургууд шиг — ангилал бүр өөр өөр
            дурсамжийн авдрыг нээдэг. Дараагийнхыг нь дараад бага зэрэг
            суугаарай.
          </p>
        </header>

        <div className="gallery__tabs reveal" role="tablist" aria-label="Зургийн ангилал">
          {categories.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              data-accent={c.accent}
              className={`gallery__tab ${active === c.id ? 'is-active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              <span className="gallery__tab-num">0{i + 1}</span>
              <span className="gallery__tab-label">{c.label}</span>
              <span className="gallery__tab-count">{counts[c.id] ?? 0}</span>
            </button>
          ))}
        </div>

        <div
          className={`gallery__grid ${isAll ? 'gallery__grid--clean' : ''}`}
          key={active}
        >
          {photos.map((photo, i) => (
            <figure
              key={`${active}-${i}-${photo.src}`}
              className={
                isAll
                  ? 'gallery__item gallery__item--clean'
                  : `gallery__item gallery__item--${i % 4}`
              }
              style={{ '--i': i }}
            >
              <div className="gallery__photo">
                <img src={photo.src} alt={photo.caption} loading="lazy" />
                <span className="gallery__overlay" aria-hidden />
              </div>
              <figcaption className="gallery__caption">
                <span className="gallery__caption-num">№ {String(i + 1).padStart(2, '0')}</span>
                <span className="gallery__caption-text">{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
