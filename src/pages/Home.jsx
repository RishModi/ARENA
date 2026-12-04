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
    link: '/events',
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
  const elements = document.querySelectorAll(
    '.discovery-section, .category-detail-section, .trending-section, .matches-section'
  )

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
      rootMargin: '0px 0px -40px 0px',
    }
  )

  elements.forEach((element) => {
    element.classList.add('scroll-reveal')
    observer.observe(element)
  })

  return () => observer.disconnect()
}, [])
  return (
    <main className="home-page">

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

          <Link to="/events" className="view-all-btn">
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

            <Link to="/events" className="text-action">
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
                to="/events"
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
      <section className="matches-section" id="upcoming-matches">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">LIVE THE GAME</span>
            <h2>
              Upcoming <span>Matches</span>
            </h2>
            <p>Be there. Feel every moment. Make it memorable.</p>
          </div>

          <Link to="/events" className="view-all-btn">
            View All Events <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="match-grid">
          {matches.map((match) => (
            <div className="match-card" key={match.id}>
              <div className="match-card-top">
                <span>{match.tournament}</span>
                <span className="match-status">{match.status}</span>
              </div>

              <div className="teams">
                {Array.isArray(match.teams) ? (
                  match.teams.map((team, index) => (
                    <div className="team" key={`${match.id}-${index}`}>
                      <div className="team-logo">
                        {typeof team === 'string'
                          ? team.slice(0, 3).toUpperCase()
                          : team.shortName ||
                            team.name?.slice(0, 3).toUpperCase() ||
                            'TEAM'}
                      </div>

                      <span>
                        {typeof team === 'string'
                          ? team
                          : team.name || team.shortName}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="match-team-names">
                    {match.teamNames}
                  </div>
                )}
              </div>

              <div className="match-details">
                <div>
                  <CalendarDays size={16} />
                  <span>{match.date} · {match.time}</span>
                </div>

                <div>
                  <MapPin size={16} />
                  <span>{match.venue}</span>
                </div>
              </div>

              <div className="match-footer">
                <div>
                  <span>Starting from</span>
                  <h3>₹{match.price}</h3>
                </div>

                <Link
                  to={`/match/${match.id}`}
                  className="book-btn"
                >
                  <Ticket size={16} />
                  Book Seats
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}

export default Home