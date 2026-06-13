import { useState, useEffect } from 'react';

export default function BookingModal({ tier, onClose }) {
  const [qty, setQty] = useState(1);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' });

  useEffect(() => { setQty(1); setSuccess(false); setForm({ firstName:'', lastName:'', email:'', phone:'' }); }, [tier]);

  if (!tier) return null;

  const total = tier.price * qty;
  const fmt = n => n.toLocaleString('en-IN');

  const handleSubmit = e => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(onClose, 2500);
  };

  return (
    <div className={`overlay${tier ? ' on' : ''}`} onClick={e => e.target.classList.contains('overlay') && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        {!success ? (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <div className="modal-chip">{tier.tier} TICKET</div>
              <div className="modal-title">Complete Your Booking</div>
              <div className="modal-sub">SUNSTORM · ₹{fmt(tier.price)} per {tier.tier === 'COUPLE' ? 'couple' : 'person'}</div>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="fg">
                  <label>First Name</label>
                  <input type="text" placeholder="Rahul" required value={form.firstName}
                    onChange={e => setForm(p => ({...p, firstName: e.target.value}))} />
                </div>
                <div className="fg">
                  <label>Last Name</label>
                  <input type="text" placeholder="Sharma" required value={form.lastName}
                    onChange={e => setForm(p => ({...p, lastName: e.target.value}))} />
                </div>
              </div>
              <div className="fg">
                <label>Email Address</label>
                <input type="email" placeholder="you@email.com" required value={form.email}
                  onChange={e => setForm(p => ({...p, email: e.target.value}))} />
              </div>
              <div className="fg">
                <label>Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" required value={form.phone}
                  onChange={e => setForm(p => ({...p, phone: e.target.value}))} />
              </div>
              <div className="form-row">
                <div className="fg">
                  <label>Ticket Type</label>
                  <input type="text" value={`${tier.tier}`} readOnly style={{ color: 'var(--gold)' }} />
                </div>
                <div className="fg">
                  <label>Quantity</label>
                  <select value={qty} onChange={e => setQty(Number(e.target.value))}>
                    {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div className="total-bar">
                <span className="total-label">Total Amount</span>
                <span className="total-val">₹{fmt(total)}</span>
              </div>
              <button type="submit" className="modal-btn">Confirm &amp; Pay ₹{fmt(total)} →</button>
            </form>
          </>
        ) : (
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <div className="success-title">You're In!</div>
            <p className="success-text">Booking confirmed. Check your email for the ticket details.<br />See you at SUNSTORM!</p>
          </div>
        )}
      </div>
    </div>
  );
}
