import video1 from '../assets/video1.mp4';
import video2 from '../assets/video2.mp4';
import video3 from '../assets/video3.mp4';
import video4 from '../assets/video4.mp4';

const sets = [
  { dj: 'Aerreo',      genre: 'bollywood dj',   video: video1, embedId: 'DYJdvH_OI7L' },
  { dj: 'Mythri iyer', genre: 'kannada singer', video: video2, embedId: 'DXhLUbCTSUc' },
  { dj: 'Saranshvi',   genre: 'bollywood dj',   video: video3, embedId: 'DYBwCuJCLaf' },
  { dj: 'DJ saurabh',  genre: 'famous dj',      video: video4, embedId: 'DTvzcBOE2oW' },
];

export default function Lineup() {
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
                vid.play().catch(err => {
                  vid.muted = true;
                  vid.play();
                });
              }
            }}
            onMouseLeave={(e) => {
              const vid = e.currentTarget.querySelector('video');
              if (vid) {
                vid.pause();
                vid.muted = true;
                vid.currentTime = 0;
              }
            }}
          >
            <div className="native-video-wrapper">
              <video 
                src={s.video}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: s.dj === 'Mythri iyer' ? 'center top' : 'center', transition: 'all 0.3s' }}
                muted
                loop
                playsInline
              />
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
