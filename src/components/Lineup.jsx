const sets = [
  { time: '8:00 PM',  dj: 'DJ OPENING ACT', genre: 'Warm Up Set' },
  { time: '9:30 PM',  dj: 'DJ SET 02',       genre: 'Progressive House' },
  { time: '11:00 PM', dj: 'DJ SET 03',       genre: 'Techno / Bass' },
  { time: '12:30 AM', dj: 'HEADLINE DJ',     genre: 'Main Stage Closer' },
];

export default function Lineup() {
  return (
    <section className="lineup" id="lineup">
      <p className="section-tag">⚡ Night Schedule</p>
      <h2 className="section-title">The <span className="gold">Lineup</span></h2>
      <div className="lineup-row">
        {sets.map(s => (
          <div className="lineup-item" key={s.time}>
            <div className="lineup-time">{s.time}</div>
            <div className="lineup-dj">{s.dj}</div>
            <div className="lineup-genre">{s.genre}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
