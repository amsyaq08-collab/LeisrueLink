
"use client";

import { useState } from "react";
import {
  Search, MapPin, Heart, Ticket, Music,
  BookOpen, Gamepad2, Trophy, Palette, ArrowRight
} from "lucide-react";

const categories = [
  { name: "All", icon: "✨" },
  { name: "Events", icon: "🎵" },
  { name: "Books", icon: "📚" },
  { name: "Gaming", icon: "🎮" },
  { name: "Sports", icon: "⚽" },
  { name: "Workshops", icon: "🎨" }
];

const activities = [
  { id: 1, title: "Live Music Festival", category: "Events", location: "Kuala Lumpur", price: "RM 89", emoji: "🎸", color: "#e9d9c5" },
  { id: 2, title: "Book Lovers Weekend", category: "Books", location: "Petaling Jaya", price: "RM 25", emoji: "📚", color: "#dce7d5" },
  { id: 3, title: "Gaming Championship", category: "Gaming", location: "Shah Alam", price: "RM 50", emoji: "🎮", color: "#dcd9ed" },
  { id: 4, title: "Sunset Football Match", category: "Sports", location: "Kuala Lumpur", price: "RM 35", emoji: "⚽", color: "#f0dfc5" },
  { id: 5, title: "Creative Art Workshop", category: "Workshops", location: "Penang", price: "RM 60", emoji: "🎨", color: "#ead8df" },
  { id: 6, title: "Acoustic Night", category: "Events", location: "Johor Bahru", price: "RM 45", emoji: "🎤", color: "#d8e5e9" }
];

export default function Home() {
  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);

  const filtered = activities.filter((item) =>
    (selected === "All" || item.category === selected) &&
    (item.title.toLowerCase().includes(search.toLowerCase()) ||
     item.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main>
      <nav className="nav">
        <a className="logo" href="#">Leisure<span>Link.</span></a>
        <div className="navlinks">
          <a href="#discover">Discover</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>
        <button className="login">Get Started <ArrowRight size={16}/></button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">YOUR TIME. YOUR EXPERIENCE.</p>
          <h1>Make time for<br/><span>what you love.</span></h1>
          <p className="hero-desc">
            Discover exciting events, books and activities.
            Everything you love, all in one place.
          </p>
          <a className="hero-button" href="#discover">
            Explore experiences <ArrowRight size={18}/>
          </a>
          <div className="hero-note">✦ Discover More. Experience More.</div>
        </div>
        <div className="hero-art">
          <div className="art-circle">✦</div>
          <div className="art-card">
            <span>YOUR NEXT</span>
            <strong>GREAT<br/>EXPERIENCE.</strong>
            <div className="art-emoji">🎟️ 🎧 📖</div>
          </div>
          <div className="art-sticker">MAKE<br/>MEMORIES!</div>
        </div>
      </section>

      <section className="discover" id="discover">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR NEXT FAVOURITE</p>
            <h2>Explore experiences<span>.</span></h2>
          </div>
          <p className="muted">Something exciting is waiting for you.</p>
        </div>

        <div className="searchbar">
          <Search size={20}/>
          <input
            placeholder="Search activities or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="categories" id="categories">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={selected === cat.name ? "category active" : "category"}
              onClick={() => setSelected(cat.name)}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>

        <div className="activity-grid">
          {filtered.map((item) => (
            <article className="activity-card" key={item.id}>
              <div className="activity-image" style={{ background: item.color }}>
                <span className="activity-emoji">{item.emoji}</span>
                <button
                  className="heart"
                  onClick={() => setSaved((old) =>
                    old.includes(item.id)
                      ? old.filter((id) => id !== item.id)
                      : [...old, item.id]
                  )}
                  aria-label="Save activity"
                >
                  <Heart size={19} fill={saved.includes(item.id) ? "#e65d5d" : "none"} color={saved.includes(item.id) ? "#e65d5d" : "currentColor"}/>
                </button>
              </div>
              <div className="activity-info">
                <span className="tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p><MapPin size={15}/> {item.location}</p>
                <div className="card-bottom">
                  <strong>{item.price}<small> / person</small></strong>
                  <button className="book-button" onClick={() => alert("Booking feature coming soon!")}>
                    Book now <ArrowRight size={15}/>
                  </button>
                </div>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>No activities found. Try another search.</p>}
        </div>
      </section>

      <section className="bottom-banner" id="about">
        <div>
          <p className="eyebrow">LIFE IS ABOUT EXPERIENCES</p>
          <h2>Don't just spend your time.<br/>Make it memorable.</h2>
        </div>
        <Ticket size={65}/>
      </section>

      <footer>
        <a className="logo" href="#">Leisure<span>Link.</span></a>
        <p>Discover More. Experience More.</p>
        <small>© 2026 LeisureLink. All rights reserved.</small>
      </footer>
    </main>
  );
}
