import logoImg from '../assets/logo.png';
import organizer1Img from '../assets/organizer1.png';
import organizer2Img from '../assets/organizer2.png';

export default function Footer() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="footer" id="contact">
      <div className="footer-logo">
        <img src={logoImg} alt="Sunstorm Logo" style={{ width: '100%', maxWidth: '250px', filter: 'drop-shadow(0 0 30px rgba(255,215,0,0.25))' }} />
      </div>
      <div className="footer-sub">lights.beats.memories</div>
      
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.8rem', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Organized By</h4>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <img src={organizer1Img} alt="Surya Groups" className="organizer-img" />
          <img src={organizer2Img} alt="Anusha Ashok" className="organizer-img" />
        </div>
      </div>

      <div className="footer-links">
        <a href="#about" onClick={e=>{e.preventDefault();scrollTo('about')}}>About</a>
        <a href="#lineup" onClick={e=>{e.preventDefault();scrollTo('lineup')}}>Lineup</a>
        <a href="#tickets" onClick={e=>{e.preventDefault();scrollTo('tickets')}}>Tickets</a>
      </div>
      <div className="footer-contact" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
        <a href="tel:8884444652" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem' }}>📞 8884444652</a>
        <a href="https://maps.app.goo.gl/GonqmcTXkvHokTvY8" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', maxWidth: '300px', margin: '0 auto', lineHeight: '1.4' }}>📍 Genesis Retreat Resort NH4 Davangere</a>
      </div>
      <p className="footer-copy">© 2025 SUNSTORM. All rights reserved.</p>
    </footer>
  );
}
