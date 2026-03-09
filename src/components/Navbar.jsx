import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const close = () => { setOpen(false); setGalleryOpen(false); };

  const galleryImages = [
    { src: "https://i.pinimg.com/1200x/eb/2f/14/eb2f140d4fcbd466f092a7210fa9189d.jpg", caption: "In my Prime" },
    { src: "https://i.pinimg.com/736x/ee/5e/fb/ee5efb33d2515de8a82ccc6460d554a7.jpg", caption: "Geeking" },
    { src: "https://i.pinimg.com/736x/5e/2d/3c/5e2d3cab19eba8c392df4a55be2e8622.jpg", caption: "A fan made an Ai photo of me😂😂" },
    { src: "https://i.pinimg.com/736x/e3/14/1b/e3141b06b2aa7f29b634e2443468fdda.jpg", caption: "Grammy Awards" },
    { src: "https://i.pinimg.com/1200x/fc/14/0a/fc140a2acb428f2914a4232509841ddb.jpg", caption: "I love my fans" },
    { src: "https://i.pinimg.com/1200x/d5/c5/a5/d5c5a52505b52de6317595b494599bf8.jpg", caption: "Studio Sessions" },
    { src: "https://i.pinimg.com/736x/ce/30/79/ce3079d1e189cbfde7c7eabdc09283e3.jpg", caption: "Okay,I love this🌚" },
    { src: "https://i.pinimg.com/1200x/5c/62/ec/5c62ec55b3de201db7ef4c62e6f63f83.jpg", caption: "Lover Era · Pastel Dreams" },
  ];

  return (
    <>
      <nav className="nav">
        <div className="nav-logo">Taylor<span className="dot">✦</span></div>

        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#discography">Discography</a>
          <button
            className="nav-gallery-btn"
            onClick={() => setGalleryOpen(true)}
            aria-label="Open Gallery"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
            Gallery
          </button>
          <a href="#contact" className="nav-btn">Get in touch</a>
        </div>

        <button
          className={`nav-hamburger${open ? " open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-mobile-menu${open ? " open" : ""}`}>
        <a href="#hero"         onClick={close}>Home</a>
        <a href="#about"        onClick={close}>About</a>
        <a href="#discography"  onClick={close}>Discography</a>
        <a href="#"             onClick={() => { setOpen(false); setGalleryOpen(true); }}>Gallery</a>
        <a href="#contact"      onClick={close} className="nav-btn">Get in touch</a>
      </div>

      {galleryOpen && (
        <div className="gallery-overlay" onClick={() => setGalleryOpen(false)}>
          <div className="gallery-panel" onClick={e => e.stopPropagation()}>
            <div className="gallery-panel-header">
              <div>
                <span className="section-tag" style={{marginBottom:0}}>Visual Archive</span>
                <h3 className="gallery-panel-title">Gallery</h3>
              </div>
              <button className="gallery-close" onClick={() => setGalleryOpen(false)} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((img, i) => (
                <div className="gallery-item" key={i}>
                  <img src={img.src} alt={img.caption} loading="lazy" />
                  <div className="gallery-item-caption">{img.caption}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
