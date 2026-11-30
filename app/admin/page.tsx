
"use client";

import { useEffect, useState } from "react";
import { MapPin, Calendar, Clock, Users, Ticket, RefreshCw } from "lucide-react";

export default function AdminPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  function loadBookings() {
    const stored = localStorage.getItem("leisurelink-bookings");

    if (stored) {
      setBookings(JSON.parse(stored));
    } else {
      setBookings([]);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  const pending = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const totalRevenue = bookings.reduce(
    (sum, booking) => sum + booking.total,
    0
  );

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f6f7f4",
      padding: "25px",
      color: "#222"
    }}>
      <div style={{
        maxWidth: "1000px",
        margin: "auto"
      }}>

        <h1>LeisureLink Admin</h1>
        <p>Booking Management Dashboard</p>

        <button
          onClick={loadBookings}
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            background: "white",
            cursor: "pointer"
          }}
        >
          <RefreshCw size={15} /> Refresh bookings
        </button>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "15px",
          marginTop: "25px"
        }}>

          <div style={cardStyle}>
            <Ticket />
            <h2>{bookings.length}</h2>
            <p>Total Bookings</p>
          </div>

          <div style={cardStyle}>
            <Clock />
            <h2>{pending}</h2>
            <p>Pending Bookings</p>
          </div>

          <div style={cardStyle}>
            <Users />
            <h2>{bookings.reduce(
              (sum, b) => sum + b.quantity, 0
            )}</h2>
            <p>Total Tickets</p>
          </div>

          <div style={cardStyle}>
            <h2>RM {totalRevenue}</h2>
            <p>Total Booking Value</p>
          </div>

        </div>

        <h2 style={{ marginTop: "35px" }}>All Bookings</h2>

        {bookings.length === 0 && (
          <div style={cardStyle}>
            <p>No bookings found.</p>
            <p>Bookings made on this browser will appear here.</p>
          </div>
        )}

        {bookings.map((booking) => (
          <div key={booking.bookingId} style={{
            ...cardStyle,
            marginTop: "15px"
          }}>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px"
            }}>
              <h3>
                {booking.activity.emoji} {booking.activity.title}
              </h3>

              <span style={{
                background: booking.status === "Confirmed"
                  ? "#d9f2df"
                  : "#fff0cf",
                padding: "7px 12px",
                borderRadius: "20px",
                height: "fit-content"
              }}>
                {booking.status}
              </span>
            </div>

            <p>Booking ID: {booking.bookingId}</p>

            <p>
              <Calendar size={16}/> {booking.date}
            </p>

            <p>
              <Clock size={16}/> {booking.time}
            </p>

            <p>
              <Users size={16}/> {booking.quantity} ticket(s)
            </p>

            <p>
              💰 Total: RM {booking.total}
            </p>

            <p>
              <MapPin size={16}/> {booking.activity.venue}
            </p>

            <p style={{ color: "#777" }}>
              {booking.activity.address}
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                booking.activity.venue + " " + booking.activity.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Google Maps
            </a>

          </div>
        ))}

        <p style={{
          marginTop: "30px",
          color: "#888",
          fontSize: "13px"
        }}>
          LeisureLink Admin Dashboard
        </p>

      </div>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
};
