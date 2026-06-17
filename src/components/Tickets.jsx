const TIERS = [
  {
    tier: 'General',
    price: 1000,
    id: '6a2e7b310c17273d5685f0b3',
    features: ['General/Stag Area', 'Full Audio & Video Experience', 'Stag Wristband', 'Welcome Drink'],
  },
  {
    tier: 'Couple',
    price: 1800,
    id: '6a2e7b320c17273d5685f0b4',
    best: true,
    features: ['Couple Entry (for Male & Female)', 'Elevated Zone Access', 'Exclusive Couple Experience', 'Exclusive 10% Discount on Tickets', 'Welcome Drink'],
  },
  {
    tier: 'VIP',
    price: 1500,
    id: '6a2e7b320c17273d5685f0b5',
    features: ['VIP Lounge Access', 'Premium Front Row/Viewing Area', 'Priority Entry', 'Premium Concert Experience', 'VIP Wristband', 'Welcome Drink'],
  },
];

export default function Tickets({ tiers = TIERS, onBook }) {
  return (
    <section className="tickets" id="tickets">
      <p className="section-tag">⚡ Choose Your Experience</p>
      <h2 className="section-title">Get Your <span className="gold">Tickets</span></h2>
      <p className="tickets-subtitle">Three tiers. One night. Zero regrets. Pick your ticket and secure your spot now.</p>

      <div className="tickets-grid">
        {tiers.map(tier => (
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
            <div className="t-ppp">per ticket</div>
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
