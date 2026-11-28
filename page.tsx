'use client';

import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Heart, Ticket, Compass, UserRound, ArrowUpRight, Sparkles, Menu } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Activity = {
  id: string;
  title: string;
  category: string;
  location: string;
  price: number;
  image_url: string;
  description?: string;
};

const demo: Activity[] = [
  { id:"1", title:"The Midnight Cinema", category:"Movies", location:"Kuala Lumpur", price:18, image_url:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85", description:"Catch the latest films and make your movie night memorable." },
  { id:"2", title:"Live Music Weekend", category:"Events", location:"Kuala Lumpur", price:65, image_url:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85", description:"Discover live music, new artists and unforgettable moments." },
  { id:"3", title:"Book & Brew", category:"Books", location:"Petaling Jaya", price:12, image_url:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85", description:"Explore a cosy bookstore and find your next favourite read." },
  { id:"4", title:"Escape the Room", category:"Games", location:"Kuala Lumpur", price:45, image_url:"https://images.unsplash.com/photo-1511512570210-1d8e6b3a9e5a?auto=format&fit=crop&w=1000&q=85", description:"Solve clues together in an immersive escape-room experience." },
  { id:"5", title:"Creative Pottery", category:"Workshops", location:"Shah Alam", price:80, image_url:"https://images.unsplash.com/photo-1565193298595-6e2c4b4a6a3d?auto=format&fit=crop&w=1000&q=85", description:"Try something new and create a piece of pottery of your own." },
  { id:"6", title:"Indoor Adventure", category:"Attractions", location:"Subang Jaya", price:35, image_url:"https://images.unsplash.com/photo-1533174074596-0388b7a5e9a2?auto=format&fit=crop&w=1000&q=85", description:"A fun day out with activities for friends and family." },
];

const categories = ["All", "Movies", "Events", "Books", "Games", "Workshops", "Attractions"];

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>(demo);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Activity | null>(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadActivities() {
      if (!supabase) return;
      const { data, error } = await supabase.from("activities").select("*").eq("is_active", true).order("created_at", { ascending: false });
      if (!error && data?.length) setActivities(data as Activity[]);
    }
    loadActivities();
  }, []);

  const filtered = useMemo(() => activities.filter(a =>
    (category === "All" || a.category === category) &&
    (a.title.toLowerCase().includes(query.toLowerCase()) || a.category.toLowerCase().includes(query.toLowerCase()) || a.location.toLowerCase().includes(query.toLowerCase()))
  ), [activities, category, query]);

  async function book(activity: Activity) {
    if (!supabase) {
      setMessage("Connect Supabase to save bookings. Demo mode: booking flow preview only.");
      setSelected(activity);
      return;
    }
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setMessage("Please sign in to book. Add authentication in your next development step.");
      setSelected(activity);
      return;
    }
    const { error } = await supabase.from("bookings").insert({ user_id: auth.user.id, activity_id: activity.id, quantity: 1, status: "pending" });
    setMessage(error ? error.message : "Booking request saved! Check your bookings.");
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">L</span> LeisureLink</a>
        <div className="nav-links"><a href="#discover">Discover</a><a href="#categories">Categories</a><a href="#about">About</a></div>
        <button className="signin" onClick={() => setMessage("Sign-in will be enabled when you connect Supabase Auth.")}>Sign in <ArrowUpRight size={16}/></button>
        <button className="mobile-menu" aria-label="Menu"><Menu/></button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={15}/> YOUR TIME, WELL SPENT</div>
          <h1>Make plans.<br/><span>Make memories.</span></h1>
          <p>Find your next favourite thing to do. Discover experiences, book your spot and enjoy life — all in one place.</p>
          <div className="searchbox"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search events, activities, places..."/><button onClick={()=>document.getElementById("discover")?.scrollIntoView({behavior:"smooth"})}>Explore</button></div>
          <div className="hero-note"><MapPin size={15}/> Explore experiences around Malaysia</div>
        </div>
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=90" alt="Friends enjoying a day out"/><div className="floating-card"><span className="floating-icon">✦</span><div><strong>Find your next adventure</strong><small>Curated for your free time</small></div></div></div>
      </section>

      <section className="categories section" id="categories">
        <div className="section-head"><div><p className="eyebrow">EXPLORE YOUR INTERESTS</p><h2>What are you in the mood for?</h2></div><a href="#discover" className="text-link">Explore all <ArrowUpRight size={16}/></a></div>
        <div className="category-row">
          {categories.map((c, i)=><button key={c} className={`category-pill ${category===c?"active":""}`} onClick={()=>{setCategory(c);document.getElementById("discover")?.scrollIntoView({behavior:"smooth"});}}><span>{["✦","🎬","🎤","📚","🎮","🎨","🎡"][i]}</span>{c}</button>)}
        </div>
      </section>

      <section className="section discover" id="discover">
        <div className="section-head"><div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>Discover experiences</h2><p className="subhead">A little inspiration for your next day out.</p></div><div className="result-count">{filtered.length} experiences</div></div>
        {message && <div className="notice">{message}<button onClick={()=>setMessage("")}>×</button></div>}
        <div className="cards">
          {filtered.map(activity=><article className="activity-card" key={activity.id}>
            <div className="card-image"><img src={activity.image_url} alt={activity.title}/><span className="card-category">{activity.category}</span><button className={`heart ${saved.includes(activity.id)?"saved":""}`} onClick={()=>setSaved(prev=>prev.includes(activity.id)?prev.filter(x=>x!==activity.id):[...prev,activity.id])} aria-label="Save"><Heart size={18} fill={saved.includes(activity.id)?"currentColor":"none"}/></button></div>
            <div className="card-info"><h3>{activity.title}</h3><p><MapPin size={14}/>{activity.location}</p><div className="card-bottom"><strong>RM {activity.price.toFixed(2)}<small> / person</small></strong><button onClick={()=>setSelected(activity)}>View details <ArrowUpRight size={15}/></button></div></div>
          </article>)}
        </div>
        {filtered.length===0 && <div className="empty">No results. Try another search or category.</div>}
      </section>

      <section className="banner" id="about"><div><p className="eyebrow">YOUR NEXT STORY STARTS HERE</p><h2>Less scrolling.<br/>More living.</h2><p>Bring your plans and your people together with LeisureLink.</p></div><div className="banner-art">✷</div></section>
      <footer><a className="brand" href="#"><span className="brand-mark">L</span> LeisureLink</a><p>Discover More. Experience More.</p><span>© 2026 LeisureLink</span></footer>

      {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}>×</button><img src={selected.image_url} alt={selected.title}/><div className="modal-body"><span className="card-category static">{selected.category}</span><h2>{selected.title}</h2><p><MapPin size={15}/> {selected.location}</p><p>{selected.description}</p><strong>RM {selected.price.toFixed(2)} per person</strong><button className="book-button" onClick={()=>book(selected)}><Ticket size={17}/> Book this experience</button></div></div></div>}
    </main>
  );
}
