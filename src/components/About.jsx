import { useState, useEffect } from 'react';

const stats = [
  { n: '4', l: 'Live DJ Sets' },
  { n: '8h+', l: 'Non-Stop Music' },
  { n: '360°', l: 'Light & Sound' },
  { n: '3', l: 'Ticket Tiers' },
];

export default function About() {
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const handleLoad = () => setLoadVideo(true);
    if (document.readyState === 'complete') {
      setLoadVideo(true);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div>
          <p className="section-tag">⚡ About the Night</p>
          <h2 className="section-title">One Night.<br /><span className="gold">Infinite Energy.</span></h2>
          <p className="about-text">
            Sunstorm is not just a DJ show — it is a full sensory experience.
            Thundering basslines, laser-lit skies, and beats that move through your bones.
            Four world-class DJs, one legendary night. Whether you're front row or deep in
            the crowd, every moment is designed to hit different.
          </p>
          <div className="stats-grid">
            {stats.map(s => (
              <div className="stat" key={s.l}>
                <div className="stat-n">{s.n}</div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-visual">
          {loadVideo ? (
            <video
              src="/video/laserface.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'rgba(2,8,24,0.4)', backdropFilter: 'blur(5px)' }} />
          )}
          <div className="about-visual-label">Laserface · Live 3D Experience</div>
        </div>
      </div>
    </section>
  );
}
