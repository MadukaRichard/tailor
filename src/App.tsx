import { useEffect } from "react";
import "./App.css";
// @ts-ignore
import Navbar from "./components/Navbar";
// @ts-ignore
import Hero from "./components/Hero";
// @ts-ignore
import About from "./components/About";
// @ts-ignore
import FanCard from "./components/FanCard";
// @ts-ignore
import MeetGreet from "./components/MeetGreet";
// @ts-ignore
import Discography from "./components/Discography";
// @ts-ignore
import Footer from "./components/Footer";

const BRANDS = [
  { name: "Republic Records",     Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg> },
  { name: "Taylor Nation",        Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
  { name: "Universal Music",      Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg> },
  { name: "Spotify",              Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg> },
  { name: "Eras Tour",            Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
  { name: "Grammy Awards",        Icon: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
];

const PROJECTS = [
  { bg: "bg1", tag: "Signature Hit",  title: "Anti-Hero",              sub: "2022 · Midnights · #1 for 8 Weeks",
    image: "https://i.pinimg.com/1200x/59/9a/28/599a281e5850ee1dbb62dd79e052d3ca.jpg" },
  { bg: "bg2", tag: "Historic Tour",  title: "The Eras Tour",          sub: "2023–2024 · $2B+ Revenue · 151 Shows",
    image: "https://i.pinimg.com/736x/d2/1b/62/d21b62c0ab4a0fb32452eccaa1687301.jpg" },
  { bg: "bg3", tag: "Artistry",       title: "Taylor's Version",       sub: "2021–2023 · 4 Re-Recorded Albums",
    image: "https://i.pinimg.com/736x/19/6b/94/196b948a05c6c5c4034fa32c6e1c7342.jpg" },
];

const STATS = [
  { n: "14",     l: "Grammy Wins"      },
  { n: "200M+",  l: "Records Sold"     },
  { n: "200+",   l: "Songs Written"    },
  { n: "20+",    l: "Years Performing" },
];

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("vis"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".sr").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />

      {/* BRANDS */}
      <div className="brands">
        <div className="brands-label">Partners &amp; Affiliates</div>
        <div className="brands-track">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <div className="brand-pill" key={i}>
              <b.Icon />{b.name}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <About />

      {/* FAN CARD */}
      <FanCard />

      {/* MEET & GREET */}
      <MeetGreet />

      {/* DISCOGRAPHY */}
      <Discography />

      {/* PROJECTS */}
      <div className="projects">
        {PROJECTS.map((p, i) => (
          <div className={`pc sr d${i}`} key={i}>
            <div className={`pc-bg ${p.bg}`} style={{ display: "flex", alignItems: "stretch", justifyContent: "stretch", overflow: "hidden" }}>
              <img
                src={p.image}
                alt={p.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", flex: 1 }}
              />
            </div>
            <div className="pc-overlay" />
            <div className="pc-info">
              <span className="pc-tag">{p.tag}</span>
              <div className="pc-title">{p.title}</div>
              <div className="pc-sub">{p.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* STATS */}
      <div className="stats">
        {STATS.map((s, i) => (
          <div className={`stat sr d${i}`} key={i}>
            <div className="stat-n">{s.n}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        ))}
      </div>

      {/* QUOTE */}
      <section className="quote-wrap">
        <div className="q-watermark">TAYLOR</div>
        <span className="q-mark">"</span>
        <blockquote>Long story short, I survived.</blockquote>
        <div className="q-by">— Taylor Swift</div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-left sr">
          <span className="section-tag">Get In Touch</span>
          <h2>Let's Make<br /><em>Magic</em><br />Together</h2>
          <p>
            Whether it's a collaboration, live booking, or licensing inquiry —
            reach out and let's create something unforgettable.
          </p>
        </div>
        <div className="cf sr d1">
          <div className="cf-row">
            <input placeholder="Your name" />
            <input placeholder="Your email" />
          </div>
          <input placeholder="Subject" />
          <textarea placeholder="Tell me about your project..." />
          <a
            href="mailto:taylorswiftofficial41@gmail.com"
            className="cf-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            Send Message
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
