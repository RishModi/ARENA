import { useEffect } from 'react'
import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Ticket,
  Trophy,
  Film,
  Music2,
  Mic2,
  Drama,
  Flame,
  Clapperboard,
  Goal,
  CircleDot,
  Sparkles,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import matches from '../data/matches'

const categories = [
  {
    title: 'Sports',
    subtitle: 'Feel every moment.',
    description: 'From legendary rivalries to unforgettable match days.',
    icon: Trophy,
    className: 'sports',
    count: 'LIVE & UPCOMING',
    link: '/cinema',
  },
  {
    title: 'Movies',
    subtitle: 'Your next favourite story.',
    description: 'Discover films, explore shows and choose your perfect seat.',
    icon: Film,
    className: 'movies',
    count: 'NOW SHOWING',
    link: '/events',
  },
  {
    title: 'Live Entertainment',
    subtitle: 'Make nights memorable.',
    description: 'Concerts, comedy, theatre and experiences worth going out for.',
    icon: Music2,
    className: 'entertainment',
    count: 'COMING UP',
    link: '/events',
  },
]

const sports = [
  { name: 'Cricket', icon: Trophy },
  { name: 'Football', icon: Goal },
  { name: 'Basketball', icon: CircleDot },
  { name: 'Tennis', icon: CircleDot },
]

const entertainment = [
  { name: 'Concerts', icon: Music2 },
  { name: 'Stand-up Comedy', icon: Mic2 },
  { name: 'Theatre', icon: Drama },
  { name: 'Festivals', icon: Sparkles },
]

const trending = [
  {
    category: 'SPORTS',
    title: 'The thrill of match day',
    description: 'Be there when history happens.',
    icon: Trophy,
    className: 'trend-sports',
  },
  {
    category: 'MOVIES',
    title: 'Stories on the big screen',
    description: 'Find your next cinematic experience.',
    icon: Clapperboard,
    className: 'trend-movies',
    link: '/cinema',
  },
  {
    category: 'LIVE ENTERTAINMENT',
    title: 'The energy of live shows',
    description: 'Experience the moment, not just the screen.',
    icon: Music2,
    className: 'trend-live',
  },
]

function Home() {
  useEffect(() => {
  const container = document.querySelector('.interactive-particles')

  if (!container) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion) return

  const particles = []
  const particleCount = 1000
  const interactionRadius = 200

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span')

    particle.className = 'interactive-particle'

    const x = Math.random() * 100
    const y = Math.random() * 100
    const size = Math.random() * 2.5 + 1

    particle.style.left = `${x}%`
    particle.style.top = `${y}%`
    particle.style.width = `${size}px`
    particle.style.height = `${size}px`

    container.appendChild(particle)

    particles.push({
      element: particle,
      x: window.innerWidth * (x / 100),
      y: window.innerHeight * (y / 100),
      randomX: (Math.random() - 0.5) * 100,
      randomY: (Math.random() - 0.5) * 100,
    })
  }

  const handlePointerMove = (event) => {
    const mouseX = event.clientX
    const mouseY = event.clientY

    particles.forEach((particle) => {
      const dx = particle.x - mouseX
      const dy = particle.y - mouseY
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < interactionRadius) {
        const force = (interactionRadius - distance) / interactionRadius

        const angle = Math.atan2(dy, dx)

        const randomDirection = (Math.random() - 0.5) * 1.5

        const moveX =
          Math.cos(angle + randomDirection) * force * 65 +
          particle.randomX * force * 0.12

        const moveY =
          Math.sin(angle + randomDirection) * force * 65 +
          particle.randomY * force * 0.12

        particle.element.style.transform =
          `translate3d(${moveX}px, ${moveY}px, 0) scale(1.8)`

        particle.element.classList.add('particle-active')
      } else {
        particle.element.style.transform =
          'translate3d(0, 0, 0) scale(1)'

        particle.element.classList.remove('particle-active')
      }
    })
  }

  window.addEventListener('pointermove', handlePointerMove, {
    passive: true,
  })

  return () => {
    window.removeEventListener('pointermove', handlePointerMove)
    container.replaceChildren()
  }
}, [])

  useEffect(() => {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion) return

  const selectors = [
    '.discovery-section',
    '.category-detail-section',
    '.trending-section',
    '.section-heading',
    '.discovery-card',
    '.subcategory-card',
    '.movie-discovery-panel',
    '.trending-card',
  ]

  const elements = document.querySelectorAll(selectors.join(','))

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  )

  elements.forEach((element, index) => {
    element.classList.add('scroll-reveal')

    element.style.setProperty(
      '--reveal-delay',
      `${(index % 4) * 110}ms`
    )

    observer.observe(element)
  })

  return () => observer.disconnect()
}, [])
  return (
    <main className="home-page">
      <div className="ambient-scene" aria-hidden="true">
        <div className="ambient-glow ambient-glow-one"></div>
        <div className="ambient-glow ambient-glow-two"></div>
        <div className="ambient-glow ambient-glow-three"></div>

        <div className="ambient-particles"></div>
        <div className="interactive-particles" aria-hidden="true"></div>
        <div className="shooting-stars">
          <span className="shooting-star star-one"></span>
          <span className="shooting-star star-two"></span>
          <span className="shooting-star star-three"></span>
          <span className="shooting-star star-four"></span>
          <span className="shooting-star star-five"></span>
          <span className="shooting-star star-six"></span>
          <span className="shooting-star star-seven"></span>
          <span className="shooting-star star-eight"></span>
          <span className="shooting-star star-nine"></span>
          <span className="shooting-star star-ten"></span>
          <span className="shooting-star star-eleven"></span>
          <span className="shooting-star star-twelve"></span>
          <span className="shooting-star star-thirteen"></span>
          <span className="shooting-star star-fourteen"></span>
        </div>
      </div>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot"></span>
            ONE DESTINATION. COUNTLESS EXPERIENCES.
          </div>

          <h1>
            Life happens
            <br />
            <span>outside the screen.</span>
          </h1>

          <p className="hero-description">
            From the roar of a stadium to the magic of cinema,
            discover experiences worth stepping out for.
          </p>

          <div className="hero-buttons">
            <a href="#explore-categories" className="primary-btn">
              Explore Experiences
              <ArrowUpRight size={18} />
            </a>

            <Link to="/events" className="secondary-btn">
              Discover Events
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>360°</h3>
              <p>Immersive Experiences</p>
            </div>

            <div>
              <h3>3D</h3>
              <p>Next-Level Venues</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>Things To Experience</p>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DISCOVER SOMETHING EXTRAORDINARY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>


      {/* MAIN CATEGORIES */}
      <section className="discovery-section" id="explore-categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">YOUR WORLD OF EXPERIENCES</span>
            <h2>
              What are you <span>in the mood for?</span>
            </h2>
            <p>Choose your world. We'll take you there.</p>
          </div>
        </div>

        <div className="category-discovery-grid">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Link
                to={category.link}
                className={`discovery-card ${category.className}`}
                key={category.title}
              >
                <div className="discovery-card-top">
                  <span>{category.count}</span>
                  <ArrowUpRight size={20} />
                </div>

                <div className="discovery-card-content">
                  <div className="discovery-icon">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <h3>{category.title}</h3>
                  <h4>{category.subtitle}</h4>
                  <p>{category.description}</p>
                </div>

                <div className="discovery-card-footer">
                  EXPLORE CATEGORY
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            )
          })}
        </div>
      </section>


      {/* SPORTS */}
      <section className="category-detail-section" id="sports">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE WORLD OF SPORTS</span>
            <h2>
              Feel the <span>adrenaline.</span>
            </h2>
            <p>From the first whistle to the final moment.</p>
          </div>

          <Link to="/events" className="view-all-btn">
            Explore Sports <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="subcategory-grid">
          {sports.map((sport) => {
            const Icon = sport.icon

            return (
              <Link
                to="/events"
                className="subcategory-card"
                key={sport.name}
              >
                <Icon size={23} strokeWidth={1.5} />
                <span>{sport.name}</span>
                <ArrowUpRight size={15} className="subcategory-arrow" />
              </Link>
            )
          })}
        </div>
      </section>


      {/* MOVIES */}
      <section className="category-detail-section movies-detail" id="movies">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE MAGIC OF CINEMA</span>
            <h2>
              Stories worth <span>watching.</span>
            </h2>
            <p>Find the next movie you'll remember.</p>
          </div>

          <Link to="/cinema" className="view-all-btn">
            Explore Movies <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="movie-discovery-panel">
          <div className="movie-panel-icon">
            <Film size={34} strokeWidth={1.4} />
          </div>

          <div className="movie-panel-content">
            <span>YOUR NEXT CINEMATIC EXPERIENCE</span>
            <h3>Big stories deserve a bigger experience.</h3>
            <p>
              Discover movies, explore showtimes and get ready
              for a whole new way to experience cinema.
            </p>

            <Link to="/cinema" className="text-action">
              Discover Movies <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="movie-panel-decoration">
            <Clapperboard size={115} strokeWidth={0.7} />
          </div>
        </div>
      </section>


      {/* LIVE ENTERTAINMENT */}
      <section
        className="category-detail-section"
        id="live-entertainment"
      >
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">BEYOND THE ORDINARY</span>
            <h2>
              Feel the <span>live energy.</span>
            </h2>
            <p>Some moments are better experienced together.</p>
          </div>

          <Link to="/events" className="view-all-btn">
            Explore Events <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="subcategory-grid entertainment-grid">
          {entertainment.map((item) => {
            const Icon = item.icon

            return (
              <Link
                to="/events"
                className="subcategory-card"
                key={item.name}
              >
                <Icon size={23} strokeWidth={1.5} />
                <span>{item.name}</span>
                <ArrowUpRight size={15} className="subcategory-arrow" />
              </Link>
            )
          })}
        </div>
      </section>


      {/* TRENDING EXPERIENCES */}
      <section className="trending-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              WHAT'S HAPPENING
            </span>
            <h2>
              Experiences worth <span>exploring.</span>
            </h2>
            <p>A little inspiration for your next outing.</p>
          </div>
        </div>

        <div className="trending-grid">
          {trending.map((item) => {
            const Icon = item.icon

            return (
              <Link
                to={item.link || '/events'}
                className={`trending-card ${item.className}`}
                key={item.title}
              >
                <div className="trending-card-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="trending-card-action">
                  Discover More <ArrowUpRight size={16} />
                </div>
              </Link>
            )
          })}
        </div>
      </section>


      {/* UPCOMING MATCHES — EXISTING DATA */}

    </main>
  )
}

export default Home