export default function Hero({ onTicketClick }) {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="hero-eyebrow">The Ultimate DJ Experience</div>
      <h1 className="hero-title">SUNSTORM</h1>
      <p className="hero-sub"><b>lights</b>.<b>beats</b>.<b>memories</b></p>

      <div className="hero-meta">
        <div className="meta-item">
          <span className="meta-val" style={{ fontSize: '1.1rem' }}>27/06/26</span>
          <span className="meta-lbl">Date</span>
        </div>
        <div className="meta-item">
          <span className="meta-val" style={{ fontSize: '1.1rem' }}>Genesis Retreat Resort, NH4 Davangere</span>
          <span className="meta-lbl">Venue</span>
        </div>
        <div className="meta-item">
          <span className="meta-val">4</span>
          <span className="meta-lbl">World-Class DJs</span>
        </div>
        <div className="meta-item">
          <span className="meta-val">8h+</span>
          <span className="meta-lbl">Non-Stop Music</span>
        </div>
      </div>

      <div className="hero-btns">
        <button className="btn-primary" onClick={onTicketClick}>Get Your Tickets →</button>
        <button className="btn-outline" onClick={() => scrollTo('about')}>Learn More</button>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}
