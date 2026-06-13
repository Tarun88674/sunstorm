import { useState } from 'react';

export default function Navbar({ onBuyClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="nav">
      <div className="nav-logo">⚡ <span>SUN</span>STORM</div>
      
      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#about" onClick={e => { e.preventDefault(); scrollTo('about'); }}>About</a></li>
        <li><a href="#lineup" onClick={e => { e.preventDefault(); scrollTo('lineup'); }}>Lineup</a></li>
        <li><a href="#dj-stage" onClick={e => { e.preventDefault(); scrollTo('dj-stage'); }}>DJ Booth</a></li>
        <li><a href="#tickets" onClick={e => { e.preventDefault(); scrollTo('tickets'); }}>Tickets</a></li>
        <li><a href="#tickets" className="nav-cta" onClick={e => { e.preventDefault(); setIsOpen(false); onBuyClick(); }}>Buy Now</a></li>
      </ul>
    </nav>
  );
}
