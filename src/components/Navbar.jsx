import { useState, useEffect } from 'react';
import logoOrb from '../assets/logo_orb.png';
import logoText from '../assets/logo_text.png';

export default function Navbar({ onBuyClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`} style={{ padding: scrolled ? '0.5rem 5%' : '1rem 5%', transition: 'all 0.3s ease' }}>
      <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '15px' }} onClick={() => scrollTo('hero')}>
        
        {/* Orb Container */}
        <div style={{ width: '45px', height: '45px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
          <img src={logoOrb} alt="Sunstorm Orb" style={{ position: 'absolute', height: '45px', transform: 'rotate(90deg)', filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.5))' }} />
        </div>

        {/* Text Container */}
        <div className="nav-logo-text" style={{ width: '160px', height: '45px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
          <img src={logoText} alt="Sunstorm Text" style={{ position: 'absolute', height: '160px', transform: 'rotate(90deg)', filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.3))' }} />
        </div>

      </div>
      
      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#about" onClick={e => { e.preventDefault(); scrollTo('about'); }}>About</a></li>
        <li><a href="#lineup" onClick={e => { e.preventDefault(); scrollTo('lineup'); }}>Lineup</a></li>

        <li><a href="#tickets" onClick={e => { e.preventDefault(); scrollTo('tickets'); }}>Tickets</a></li>
        <li><a href="#tickets" className="nav-cta" onClick={e => { e.preventDefault(); setIsOpen(false); onBuyClick(); }}>Buy Now</a></li>
      </ul>
    </nav>
  );
}
