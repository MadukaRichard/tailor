export default function About() {
  return (
    <section className="about-full" id="about">
      <div className="af-image-col sr">
        <div className="af-img-wrap">
          <img
            src="https://wallpapers.com/images/high/red-taylors-version-p5s4hl1fzxfeu7wk.webp"
            alt="Taylor Swift"
          />
          <div className="af-img-caption">
            <span>West Reading, Pennsylvania</span>
            <span>Est. 1989</span>
          </div>
        </div>
        <div className="af-credentials">
          {[
            ["14", "Grammy Wins"],
            ["50+", "Nominations"],
            ["200+", "Songs Written"],
            ["1B+", "Streams Monthly"],
          ].map(([n, l]) => (
            <div className="af-cred" key={l}>
              <span className="af-cred-n">{n}</span>
              <span className="af-cred-l">{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="af-text-col sr d1">
        <span className="section-tag">The Icon</span>
        <h2 className="af-heading">
          More Than a Voice —<br /><em>A Generation</em>
        </h2>
        <div className="af-body">
          <p>
            Taylor Swift is a globally recognized artist, songwriter, actress, and
            entrepreneur whose career has redefined the landscape of modern pop music
            across multiple genres and eras. A prolific storyteller with a catalog
            spanning country, pop, folk, and alternative — including the multi-platinum standards
            <strong> "Love Story"</strong>, <strong>"Shake It Off"</strong>, and <strong>"All Too Well"</strong> —
            her contributions have earned 14 Grammy Awards and the title of the most-streamed
            female artist of all time.
          </p>
          <p>
            Beyond her artistry, Swift is a formidable advocate for artists' rights,
            having re-recorded her first six studio albums as "Taylor's Version" — a landmark
            moment in music ownership history. Her Eras Tour became the highest-grossing
            concert tour in history, generating over $1 billion in revenue.
          </p>
          <p>
            Named Time Person of the Year 2023 — while simultaneously breaking streaming
            records and reinventing the stadium concert experience. Taylor doesn't follow trends.
            She creates them.
          </p>
        </div>
        <div className="af-tags">
          {[
            "Grammy Album of the Year × 4",
            "Time Person of the Year '23",
            "Billboard Artist of the Decade",
            "Highest-Grossing Tour Ever",
          ].map((t) => (
            <span className="af-tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="af-cta-row">
          <a href="#discography" className="cta-btn">
            Explore Discography
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
