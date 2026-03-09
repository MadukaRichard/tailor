import { useState } from "react";

const DECADES = [
  { decade: "2000s", albums: ["Taylor Swift (2006)", "Fearless (2008)", "Fearless Platinum Ed. (2009)"] },
  { decade: "2010s", albums: ["Speak Now (2010)", "Red (2012)", "1989 (2014)", "Reputation (2017)", "Lover (2019)"] },
  { decade: "2020s", albums: ["Folklore (2020)", "Evermore (2020)", "Fearless (TV) (2021)", "Red (TV) (2021)", "Midnights (2022)", "Speak Now (TV) (2023)", "1989 (TV) (2023)", "The Tortured Poets Department (2024)"] },
  { decade: "Taylor's Version", albums: ["Fearless (Taylor's Version) (2021)", "Red (Taylor's Version) (2021)", "Speak Now (Taylor's Version) (2023)", "1989 (Taylor's Version) (2023)"] },
];

const RECENT = [
  { year: "2024", title: "The Tortured Poets Department", type: "Studio Album", desc: "Her 11th studio album — debuted with the largest opening week in history, breaking multiple streaming records globally.", highlight: true },
  { year: "2023", title: "1989 (Taylor's Version)", type: "Re-Recording", desc: "The re-recorded version of her landmark pop crossover album, featuring vault tracks and her highest-charting lead single.", highlight: false },
  { year: "2023", title: "Speak Now (Taylor's Version)", type: "Re-Recording", desc: "Re-recorded version of her entirely self-written album, reclaiming ownership of her art.", highlight: false },
  { year: "2022", title: "Midnights", type: "Studio Album", desc: "A sleepless night concept album — broke the record for most-streamed album in Spotify history in a single day.", highlight: false },
];

const DIAMONDS = [
  { num: "01", title: "Anti-Hero",              year: "2022", note: "Longest-charting #1 hit of her career" },
  { num: "02", title: "Shake It Off",            year: "2014", note: "Iconic pop crossover · billion+ streams" },
  { num: "03", title: "Love Story",              year: "2008", note: "Defined a generation of pop-country" },
  { num: "04", title: "All Too Well (10 Min.)",  year: "2021", note: "Critically acclaimed fan favourite" },
  { num: "05", title: "Blank Space",             year: "2014", note: "Chart-topping cultural moment" },
];

const COLLABS = [
  {
    partners: "Bon Iver", title: "Exile", years: "2020 · Folklore",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
  },
  {
    partners: "Ed Sheeran", title: "End Game & Everything Has Changed", years: "2012 · 2017",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  },
  {
    partners: "Kendrick Lamar & Future", title: "Both of Us / Collab Era", years: "2012–2024",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  },
];

export default function Discography() {
  const [activeDecade, setActiveDecade] = useState(0);

  return (
    <section className="disco" id="discography">
      <div className="disco-header sr">
        <span className="section-tag">The Catalog</span>
        <h2 className="disco-title">14 Eras.<br /><em>A Lifetime of Song.</em></h2>
        <p className="disco-intro">
          Over two decades, Taylor Swift has produced one of the most celebrated catalogs in pop history —
          200+ songs, 14 studio albums (including re-recordings), and a legacy still being written.
        </p>
      </div>

      <div className="disco-block sr d1">
        <div className="disco-block-label"><span className="section-tag">Studio Albums</span></div>
        <div className="disco-tabs">
          {DECADES.map((d, i) => (
            <button key={i} className={`disco-tab${activeDecade === i ? " active" : ""}`} onClick={() => setActiveDecade(i)}>
              {d.decade}
            </button>
          ))}
        </div>
        <div className="disco-album-list">
          {DECADES[activeDecade].albums.map((a, i) => (
            <div className="disco-album-row" key={`${activeDecade}-${i}`} style={{ animationDelay: `${i * 0.07}s` }}>
              <span className="disco-album-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="disco-album-name">{a}</span>
              <span className="disco-album-line" />
            </div>
          ))}
        </div>
      </div>

      <div className="disco-recent sr d1">
        <span className="section-tag">Recent Releases · 2022–2024</span>
        <div className="disco-recent-grid">
          {RECENT.map((r, i) => (
            <div className={`disco-release${r.highlight ? " highlight" : ""}`} key={i}>
              <div className="dr-year">{r.year}</div>
              <div className="dr-type">{r.type}</div>
              <div className="dr-title">{r.title}</div>
              <div className="dr-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="disco-diamonds sr d2">
        <span className="section-tag">Diamond Singles</span>
        <p className="disco-diamonds-sub">The five tracks that define her songwriting legacy</p>
        <div className="disco-diamond-list">
          {DIAMONDS.map((d, i) => (
            <div className="dd-row" key={i}>
              <span className="dd-num">{d.num}</span>
              <div className="dd-info">
                <span className="dd-title">{d.title}</span>
                <span className="dd-note">{d.note}</span>
              </div>
              <span className="dd-year">{d.year}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="disco-collabs sr d2">
        <span className="section-tag">Collaborations</span>
        <div className="disco-collab-grid">
          {COLLABS.map((c, i) => (
            <div className="dc-card" key={i}>
              <div className="dc-icon">{c.icon}</div>
              <div className="dc-title">{c.title}</div>
              <div className="dc-partners">{c.partners}</div>
              <div className="dc-years">{c.years}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="disco-stats sr">
        {[
          ["14",     "Grammy Wins"],
          ["200M+",  "Records Sold"],
          ["200+",   "Songs Written"],
          ["20+",    "Years Performing"],
          ["1B+",    "Monthly Streams"],
        ].map(([n, l]) => (
          <div className="disco-stat" key={l}>
            <span className="disco-stat-n">{n}</span>
            <span className="disco-stat-l">{l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
