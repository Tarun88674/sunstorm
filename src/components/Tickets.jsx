const TIERS = [
  {
    tier: 'GENERAL', price: 1000,
    features: ['General standing zone','Full audio experience','Access to food court','Event wristband'],
  },
  {
    tier: 'COUPLE', price: 1800, best: true,
    features: ['Couple entry (2 pax)','Elevated zone access','Better stage visibility','Priority food court'],
  },
  {
    tier: 'VIP', price: 1500,
    features: ['VIP lounge access','Front section priority','Complimentary drinks','Exclusive merch kit'],
  },
];

export default function Tickets({ onBook }) {
  return (
    <section className="tickets" id="tickets">
      <p className="section-tag">⚡ Choose Your Experience</p>
      <h2 className="section-title">Get Your <span className="gold">Tickets</span></h2>
      <p className="tickets-subtitle">Four tiers. One night. Zero regrets. Pick your block and secure your spot now.</p>

      <div className="tickets-grid">
        {TIERS.map(tier => (
          <div
            key={tier.tier}
            className={`t-card${tier.best ? ' best' : ''}`}
            onClick={() => onBook(tier)}
          >
            {tier.best && <div className="t-badge">Most Popular</div>}
            <div className="t-block">{tier.tier}</div>
            <div className="t-price-wrap" style={{ marginTop: '1rem' }}>
              <span className="t-price"><sup>₹</sup>{tier.price.toLocaleString('en-IN')}</span>
            </div>
            <div className="t-ppp">per {tier.tier === 'COUPLE' ? 'couple' : 'person'}</div>
            <div className="t-div" />
            <ul className="t-feats">
              {tier.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <button className="t-btn">Book {tier.tier}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
