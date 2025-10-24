
import React from 'react'
import { Link } from 'react-router-dom'

export default function HomePage(){
  return (
    <div className="eg-resort" dir="ltr">
      <header className="eg-header">
        <nav className="eg-nav container">
          <div className="eg-brand">
            <div className="eg-logo" aria-hidden>
              <svg viewBox="0 0 100 100" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="35" r="18" fill="#FFCC33" />
                <path d="M10 80c20-28 55-28 80 0" fill="#00AFC3" />
              </svg>
            </div>
            <div>
              <h1 className="eg-title">Champions' Anchor Resort</h1>
              <p className="eg-subtitle">El Gouna – Sports • Wellness • Luxury</p>
            </div>
          </div>

          <ul className="eg-links">
            <li><a href="/">Home</a></li>
            <li><a href="/booking">Booking</a></li>
            <li><a href="#facilities">Facilities</a></li>
            <li><a href="#payment">Payment</a></li>
          </ul>

          <Link className="eg-cta" to="/booking">Book Now</Link>
        </nav>
      </header>

      <section className="eg-hero" id="home">
        <div className="eg-hero-overlay">
          <div className="eg-hero-content container">
            <h2>Activity & Relaxation on the Red Sea Coast</h2>
            <p className="eg-hero-desc">
              Champions' Anchor Resort blends sports energy with seaside relaxation — pools, fitness, spa, and lagoon access.
            </p>
            <Link to="/booking" className="eg-btn-primary">Book your stay</Link>
          </div>
        </div>
      </section>

      <main className="container">
        <section className="eg-intro" id="about">
          <h3>About the Resort</h3>
          <p>
            Champions' Anchor Resort is a luxury resort in El Gouna offering modern sports facilities, sea views, and family-friendly rooms.
          </p>
        </section>

        <section className="eg-facilities" id="facilities">
          <h3>Our Facilities</h3>
          <div className="eg-cards">
            <article className="eg-card">
              <img src="/assets/pool.jpg" alt="Pool" />
              <h4>Olympic Pool</h4>
              <p>Full-size pool with relaxation area.</p>
            </article>

            <article className="eg-card">
              <img src="/assets/restaurant.jpg" alt="Restaurant" />
              <h4>Main Restaurant</h4>
              <p>International and local cuisine with lagoon view.</p>
            </article>

            <article className="eg-card">
              <img src="/assets/bar.jpg" alt="Bar" />
              <h4>Bar & Lounge</h4>
              <p>Cocktails and post-activity relaxation.</p>
            </article>

            <article className="eg-card">
              <img src="/assets/room.jpg" alt="Rooms" />
              <h4>Rooms & Suites</h4>
              <p>Modern rooms built for athletes and families.</p>
            </article>
          </div>
        </section>

        <section id="booking-preview" className="eg-booking-preview">
          <h3>Quick Booking</h3>
          <p>Proceed to the booking page to pick dates and services.</p>
          <Link className="eg-btn-outline" to="/booking">Go to Booking</Link>
        </section>

        <section className="eg-reviews">
          <h3>Guest Reviews</h3>
          <div className="eg-review-list">
            <blockquote className="eg-review">
              <p>⭐️⭐️⭐️⭐️⭐️ The best stay ever; very professional staff!</p>
              <cite>— Ahmed, Cairo</cite>
            </blockquote>

            <blockquote className="eg-review">
              <p>⭐️⭐️⭐️⭐️ Lovely hotel and great pool at sunset.</p>
              <cite>— Sara, Alexandria</cite>
            </blockquote>

            <blockquote className="eg-review">
              <p>⭐️⭐️⭐️⭐️ Great reception and shuttle service.</p>
              <cite>— Youssef, Hurghada</cite>
            </blockquote>
          </div>
        </section>
      </main>

      <footer className="eg-footer">
        <div className="container">
          <div>
            <strong>Champions' Anchor Resort — El Gouna</strong>
            <p>Contact: +20 100 000 0000 — info@championsanchor.eg</p>
          </div>
          <small>© {new Date().getFullYear()} All rights reserved</small>
        </div>
      </footer>
    </div>
  )
}
