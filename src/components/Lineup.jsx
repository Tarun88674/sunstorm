import { useState, useEffect } from 'react';
import video1 from '../assets/video1.mp4';
import video2 from '../assets/video2.mp4';
import video3 from '../assets/video3.mp4';
import video4 from '../assets/video4.mp4';

const sets = [
  { dj: 'Aerreo',      genre: 'International DJ/Producer', video: video1, embedId: 'DYJdvH_OI7L' },
  { dj: 'Mythri Iyer', genre: 'Kannada Singer',            video: video2, embedId: 'DXhLUbCTSUc' },
  { dj: 'Saranshvi',   genre: 'Techno DJ Artist',          video: video3, embedId: 'DYBwCuJCLaf' },
  { dj: 'DJ Saurabh',  genre: 'Bollywood DJ',              video: video4, embedId: 'DTvzcBOE2oW' },
];

export default function Lineup() {
  const [loadVideos, setLoadVideos] = useState(false);

  useEffect(() => {
    const handleLoad = () => setLoadVideos(true);
    if (document.readyState === 'complete') {
      setLoadVideos(true);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <section className="lineup" id="lineup">
      <p className="section-tag">⚡ Night Schedule</p>
      <h2 className="section-title">The <span className="gold">Lineup</span></h2>
      <div className="lineup-video-row">
        {sets.map(s => (
          <div 
            className="video-card-container" 
            key={s.dj}
            onMouseEnter={(e) => {
              const vid = e.currentTarget.querySelector('video');
              if (vid) {
                vid.muted = false;
              }
            }}
            onMouseLeave={(e) => {
              const vid = e.currentTarget.querySelector('video');
              if (vid) {
                vid.muted = true;
              }
            }}
          >
            <div className="native-video-wrapper">
              {loadVideos ? (
                <video 
                  src={s.video}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: s.dj === 'Mythri Iyer' ? 'center top' : 'center', transition: 'all 0.3s' }}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="auto"
                />
              ) : (
                <div style={{ width: '100%', height: '100%', background: 'rgba(2,8,24,0.4)', backdropFilter: 'blur(5px)' }} />
              )}
            </div>
            <div className="video-card-info" style={{ pointerEvents: 'none' }}>
              <div className="lineup-dj">{s.dj}</div>
              <div className="lineup-genre">{s.genre}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
