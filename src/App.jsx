import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Students from './components/Students'
import Teacher from './components/Teacher'
import Gallery from './components/Gallery'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  // IntersectionObserver-driven fade-in for any element with `.reveal` /
  // `.reveal-stagger`. Adds `is-visible` once the element enters the viewport.
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-stagger')
    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Home />
        <div className="section-divider container">хүн нэг бүрийн тухай</div>
        <Students />
        <div className="section-divider container">хуудсаа эргүүлье</div>
        <Teacher />
        <div className="section-divider container">зургийн дэвтэр рүү</div>
        <Gallery />
        <About />
      </main>
      <Footer />
    </>
  )
}
