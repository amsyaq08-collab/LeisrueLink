
"use client";

import { useState, useEffect } from "react";
import {
  Search, MapPin, Heart, Ticket, ArrowRight,
  Calendar, Clock, Users, Navigation, X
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
  {
    id: 1,
    title: "Live Music Festival",
    category: "Events",
    location: "Kuala Lumpur",
    venue: "The Exchange TRX",
    address: "Persiaran TRX, Kuala Lumpur",
    price: 89,
    emoji: "🎸",
    color: "#e9d9c5"
  },
  {
    id: 2,
    title: "Book Lovers Weekend",
    category: "Books",
    location: "Petaling Jaya",
    venue: "1 Utama Shopping Centre",
    address: "Bandar Utama, Petaling Jaya",
    price: 25,
    emoji: "📚",
    color: "#dce7d5"
  },
  {
    id: 3,
    title: "Gaming Championship",
    category: "Gaming",
    location: "Shah Alam",
    venue: "Setia City Convention Centre",
    address: "Setia Alam, Shah Alam",
    price: 50,
    emoji: "🎮",
    color: "#dcd9ed"
  },
  {
    id: 4,
    title: "Sunset Football Match",
    category: "Sports",
    location: "Kuala Lumpur",
    venue: "Bukit Jalil National Stadium",
    address: "Bukit Jalil, Kuala Lumpur",
    price: 35,
    emoji: "⚽",
    color: "#f0dfc5"
  },
  {
    id: 5,
    title: "Creative Art Workshop",
    category: "Workshops",
    location: "Penang",
    venue: "Hin Bus Depot",
    address: "George Town, Penang",
    price: 60,
    emoji: "🎨",
    color: "#ead8df"
  },
  {
    id: 6,
    title: "Acoustic Night",
    category: "Events",
    location: "Johor Bahru",
    venue: "R&F Mall",
    address: "Johor Bahru, Johor",
    price: 45,
    emoji: "🎤",
    color: "#d8e5e9"
  }
];

export default function Home() {
  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [bookingActivity, setBookingActivity] = useState<any>(null);
  const [showBookings, setShowBookings] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const stored = localStorage.getItem("leisurelink-bookings");
    if (stored) setBookings(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("leisurelink-bookings", JSON.stringify(bookings));
  }, [bookings]);

  const filtered = activities.filter((item) =>
    (selected === "All" || item.category === selected) &&
    (item.title.toLowerCase().includes(search.toLowerCase()) ||
     item.location.toLowerCase().includes(search.toLowerCase()) ||
     item.venue.toLowerCase().includes(search.toLowerCase()))
  );

  function createBooking(e: React.FormEvent) {
    e.preventDefault();

    const booking = {
      bookingId: "LL" + Date.now(),
      activity: bookingActivity,
      date,
      time,
      quantity,
      total: bookingActivity.price * quantity,
      status: "Pending"
    };

    setBookings((old) => [booking, ...old]);
    setBookingActivity(null);
    setDate("");
    setTime("");
    setQuantity(1);
    alert("Booking successful! Your booking has been saved.");
  }

  return (
    <main>
      <nav className="nav">
        <a className="logo" href="#">Leisure<span>Link.</span></a>

        <div className="navlinks">
          <a href="#discover">Discover</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <button className="login" onClick={() => setShowBookings(true)}>
          <Ticket size={16}/> My Bookings
        </button>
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
                >
                  <Heart
                    size={19}
                    fill={saved.includes(item.id) ? "#e65d5d" : "none"}
                    color={saved.includes(item.id) ? "#e65d5d" : "currentColor"}
                  />
                </button>
              </div>

              <div className="activity-info">
                <span className="tag">{item.category}</span>
                <h3>{item.title}</h3>

                <p>
                  <MapPin size={15}/> {item.location}
                </p>

                <div style={{fontSize: "13px", marginTop: "8px", opacity: 0.8}}>
                  📍 {item.venue}
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.venue + " " + item.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    gap: "5px",
                    alignItems: "center",
                    marginTop: "8px",
                    fontSize: "13px",
                    color: "#477b66"
                  }}
                >
                  <Navigation size={14}/> View location
                </a>

                <div className="card-bottom">
                  <strong>RM {item.price}<small> / person</small></strong>
                  <button
                    className="book-button"
                    onClick={() => setBookingActivity(item)}
                  >
                    Book now <ArrowRight size={15}/>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filtered.length === 0 && <p>No activities found.</p>}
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

      {/* BOOKING FORM */}
      {bookingActivity && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <button style={closeStyle} onClick={() => setBookingActivity(null)}>
              <X/>
            </button>

            <h2>Book Experience</h2>
            <h3>{bookingActivity.emoji} {bookingActivity.title}</h3>

            <p>
              <MapPin size={16}/> {bookingActivity.venue}
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bookingActivity.venue + " " + bookingActivity.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 View location on Google Maps
            </a>

            <form onSubmit={createBooking}>
              <label>Date</label>
              <input
                type="date"
                required
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <label>Time</label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />

              <label>Number of tickets</label>
              <input
                type="number"
                min="1"
                max="20"
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />

              <h3>Total: RM {bookingActivity.price * quantity}</h3>

              <button type="submit" className="book-button" style={{width: "100%"}}>
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MY BOOKINGS */}
      {showBookings && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <button style={closeStyle} onClick={() => setShowBookings(false)}>
              <X/>
            </button>

            <h2>🎟️ My Bookings</h2>

            {bookings.length === 0 && (
              <p>You haven't booked anything yet.</p>
            )}

            {bookings.map((booking) => (
              <div key={booking.bookingId} style={bookingStyle}>
                <h3>{booking.activity.emoji} {booking.activity.title}</h3>

                <p>📅 {booking.date}</p>
                <p>🕒 {booking.time}</p>
                <p>👥 {booking.quantity} ticket(s)</p>
                <p>💰 RM {booking.total}</p>
                <p>Status: <strong>{booking.status}</strong></p>

                <p>📍 {booking.activity.venue}</p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(booking.activity.venue + " " + booking.activity.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation size={15}/> Navigate to location
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.65)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
  padding: "16px"
};

const modalStyle: React.CSSProperties = {
  background: "white",
  color: "#222",
  borderRadius: "20px",
  padding: "25px",
  width: "100%",
  maxWidth: "480px",
  maxHeight: "90vh",
  overflowY: "auto"
};

const closeStyle: React.CSSProperties = {
  float: "right",
  background: "transparent",
  border: "none",
  cursor: "pointer"
};

const bookingStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "15px",
  marginTop: "15px"
};
