
"use client";

import { useState } from "react";

const movies = [
  { id: 1, title: "Avengers: Endgame", genre: "Action • Sci-Fi", duration: "3h 1m", rating: "13+", emoji: "🦸", color: "#263c67" },
  { id: 2, title: "The Conjuring", genre: "Horror • Thriller", duration: "1h 52m", rating: "18+", emoji: "👻", color: "#442c42" },
  { id: 3, title: "Inside Out 2", genre: "Animation • Family", duration: "1h 36m", rating: "P12", emoji: "😊", color: "#d36a91" },
  { id: 4, title: "Spider-Man", genre: "Action • Adventure", duration: "2h 20m", rating: "13+", emoji: "🕷️", color: "#a52d37" },
];

const times = ["11:00 AM", "1:30 PM", "4:00 PM", "7:30 PM", "10:00 PM"];

export default function MoviesPage() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [cinema, setCinema] = useState("GSC");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState<string[]>([]);

  function toggleSeat(seat: string) {
    setSeats(current =>
      current.includes(seat)
        ? current.filter(item => item !== seat)
        : [...current, seat]
    );
  }

  const total = seats.length * 18;

  function confirmBooking() {
    if (!date || !time || seats.length === 0) {
      alert("Please select date, time and seats.");
      return;
    }

    const booking = {
      id: Date.now(),
      movie: selectedMovie.title,
      cinema,
      date,
      time,
      seats,
      total,
      status: "Demo booking"
    };

    const existing = JSON.parse(
      localStorage.getItem("leisurelink-movie-bookings") || "[]"
    );

    localStorage.setItem(
      "leisurelink-movie-bookings",
      JSON.stringify([...existing, booking])
    );

    alert("Demo booking saved! Payment is not connected yet.");
    setSeats([]);
  }

  return (
    <main style={{ background: "#0c1020", color: "white", minHeight: "100vh", padding: "24px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "auto" }}>
        <a href="/" style={{ color: "#a5b4fc", textDecoration: "none" }}>← Back to LeisureLink</a>

        <h1 style={{ fontSize: 32, marginBottom: 4 }}>🎬 Movie Booking</h1>
        <p style={{ color: "#aab0c5" }}>Discover movies and choose your seats.</p>

        <h2>Now Showing</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 12 }}>
          {movies.map(movie => (
            <button key={movie.id} onClick={() => setSelectedMovie(movie)}
              style={{ background: movie.color, color: "white", border: selectedMovie.id === movie.id ? "3px solid white" : "2px solid transparent", borderRadius: 14, padding: 16, textAlign: "left", minHeight: 150 }}>
              <div style={{ fontSize: 38 }}>{movie.emoji}</div>
              <strong>{movie.title}</strong>
              <p style={{ fontSize: 12 }}>{movie.genre}</p>
              <small>{movie.duration} • {movie.rating}</small>
            </button>
          ))}
        </div>

        <section style={{ background: "#171d32", padding: 18, borderRadius: 16, marginTop: 24 }}>
          <h2>1. Select Cinema</h2>
          <select value={cinema} onChange={e => setCinema(e.target.value)}
            style={{ padding: 12, width: "100%", borderRadius: 8 }}>
            <option value="GSC">GSC Cinemas</option>
            <option value="TGV">TGV Cinemas</option>
          </select>

          <h2>2. Select Date</h2>
          <input type="date" value={date} min={new Date().toISOString().split("T")[0]}
            onChange={e => setDate(e.target.value)}
            style={{ padding: 12, width: "100%", borderRadius: 8 }} />

          <h2>3. Select Showtime</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {times.map(t => (
              <button key={t} onClick={() => setTime(t)}
                style={{ padding: 12, borderRadius: 8, border: "1px solid #818cf8", background: time === t ? "#6366f1" : "#252d48", color: "white" }}>
                {t}
              </button>
            ))}
          </div>

          <h2>4. Choose Seats</h2>
          <p style={{ textAlign: "center", color: "#aab0c5" }}>SCREEN</p>
          <div style={{ height: 5, background: "#a5b4fc", borderRadius: 20, margin: "12px 10px 25px" }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, maxWidth: 330, margin: "auto" }}>
            {Array.from({ length: 30 }, (_, i) => {
              const seat = `${String.fromCharCode(65 + Math.floor(i / 10))}${(i % 10) + 1}`;
              const selected = seats.includes(seat);
              const unavailable = ["A3", "B5", "C8"].includes(seat);

              return (
                <button key={seat} disabled={unavailable} onClick={() => toggleSeat(seat)}
                  style={{ padding: "10px 2px", borderRadius: 7, border: 0, color: "white", background: unavailable ? "#555b6d" : selected ? "#6366f1" : "#285d50" }}>
                  {seat}
                </button>
              );
            })}
          </div>

          <p style={{ color: "#aab0c5", fontSize: 12, textAlign: "center" }}>Green: Available • Purple: Selected • Grey: Unavailable</p>

          <div style={{ borderTop: "1px solid #39415a", marginTop: 24, paddingTop: 16 }}>
            <p>Movie: <strong>{selectedMovie.title}</strong></p>
            <p>Selected seats: <strong>{seats.join(", ") || "None"}</strong></p>
            <h2>Total: RM {total.toFixed(2)}</h2>
            <button onClick={confirmBooking}
              style={{ width: "100%", padding: 16, borderRadius: 10, border: 0, background: "#818cf8", color: "#101426", fontWeight: "bold", fontSize: 16 }}>
              Confirm Booking
            </button>
            <p style={{ color: "#aab0c5", fontSize: 12 }}>Demo only. No real cinema inventory or payment is connected.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
