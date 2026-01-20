import { useState } from 'react'
import './Hero.css'

function Hero() {
  const [query, setQuery] = useState('')

  const handleSearch = (event) => {
    event.preventDefault()
    alert(`You searched for: ${query}`)
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Search Here</h1>

        <p className="hero-sub">
          Explore projects, skills, and ideas in one place
        </p>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search portfolio..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </div>
    </section>
  )
}

export default Hero
