const TIERS = [
  {
    block: 'D', tier: 'General Entry', price: 499,
    features: ['General standing zone','Full audio experience','Access to food court','Event wristband','Standard entry pass'],
  },
  {
    block: 'C', tier: 'Premium Entry', price: 999,
    features: ['Elevated zone access','Better stage visibility','Priority food court','Premium wristband','1 complimentary drink'],
  },
  {
    block: 'B', tier: 'VIP Access', price: 1499, best: true,
    features: ['VIP lounge access','Front section priority','2 complimentary drinks','Exclusive merch kit','Meet & greet (lucky draw)','VIP gold wristband'],
  },
  {
    block: 'A', tier: 'Platinum Elite', price: 2499,
    features: ['Front-row exclusive area','Private lounge & bar','Unlimited drinks','Full merch package','Guaranteed meet & greet','Backstage pass','Platinum wristband + lanyard'],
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
            key={tier.block}
            className={`t-card${tier.best ? ' best' : ''}`}
            onClick={() => onBook(tier)}
          >
            {tier.best && <div className="t-badge">Most Popular</div>}
            <div className="t-block">{tier.block}</div>
            <div className="t-tier">{tier.tier}</div>
            <div className="t-price-wrap">
              <span className="t-price"><sup>₹</sup>{tier.price.toLocaleString('en-IN')}</span>
            </div>
            <div className="t-ppp">per person</div>
            <div className="t-div" />
            <ul className="t-feats">
              {tier.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <button className="t-btn">Book Block {tier.block}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
