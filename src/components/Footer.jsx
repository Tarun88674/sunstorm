import logoImg from '../assets/logo.png';
import organizer1Img from '../assets/organizer1.png';
import organizer2Img from '../assets/organizer2.png';
import strengthArenaImg from '../assets/strength-arena.png';
import titleSponsorImg from '../assets/title-sponsor.png';
import brandingSponsorImg from '../assets/branding-partner.png';
import associateSponsorImg from '../assets/associate-sponsor.png';
import sfxSponsorImg from '../assets/sfx-partner.png';
import photoSponsorImg from '../assets/photography-partner.png';

export default function Footer({ onOpenTerms }) {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="footer" id="contact">
      <div className="footer-logo">
        <img src={logoImg} alt="Sunstorm Logo" style={{ width: '100%', maxWidth: '250px', filter: 'drop-shadow(0 0 30px rgba(255,215,0,0.25))' }} />
      </div>
      <div className="footer-sub">Lights.Beats.Memories</div>
      
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.8rem', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Organized By</h4>
        <div className="partner-grid" style={{ marginBottom: '1.5rem' }}>
          <img src={organizer1Img} alt="Surya Groups" className="organizer-img" />
          <img src={organizer2Img} alt="Anusha Ashok" className="organizer-img" />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src={strengthArenaImg} alt="Strength Arena" className="organizer-img" />
        </div>
      </div>

      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.8rem', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Title Sponsor</h4>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src={titleSponsorImg} alt="Title Sponsor" className="organizer-img" style={{ borderRadius: '15px' }} />
        </div>
      </div>

      <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.8rem', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Partners & Sponsors</h4>
        <div className="partner-grid">
          <div style={{ textAlign: 'center' }}>
            <img src={brandingSponsorImg} alt="Branding Partner" className="small-partner-img" />
            <p style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Branding Partner</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src={associateSponsorImg} alt="Associate Sponsor" className="small-partner-img" />
            <p style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Associate Sponsor</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src={sfxSponsorImg} alt="SFX BY" className="small-partner-img" />
            <p style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', letterSpacing: '2px', textTransform: 'uppercase' }}>SFX BY</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src={photoSponsorImg} alt="Photography Partner" className="small-partner-img" />
            <p style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Photography Partner</p>
          </div>
        </div>
      </div>

      <div className="footer-links">
        <a href="#about" onClick={e=>{e.preventDefault();scrollTo('about')}}>About</a>
        <a href="#lineup" onClick={e=>{e.preventDefault();scrollTo('lineup')}}>Lineup</a>
        <a href="#tickets" onClick={e=>{e.preventDefault();scrollTo('tickets')}}>Tickets</a>
        <a href="#terms" onClick={e=>{e.preventDefault();onOpenTerms && onOpenTerms()}}>Terms & Conditions</a>
      </div>
      
      <div className="highlight-contact">
        <a href="tel:8884444652" style={{ textDecoration: 'none' }}>📞 8884444652</a>
        <a href="https://maps.app.goo.gl/GonqmcTXkvHokTvY8" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', lineHeight: '1.4' }}>📍 Genesis Retreat Resort NH4 Davangere</a>
      </div>
      
      <p className="footer-copy">© 2025 SUNSTORM. All rights reserved.</p>
    </footer>
  );
}
