export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className={`overlay ${isOpen ? 'on' : ''}`} onClick={e => e.target.classList.contains('overlay') && onClose()}>
      <div className="modal" style={{ maxWidth: '800px', maxHeight: '85vh' }}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-inner">
          <div style={{ marginBottom: '2rem' }}>
            <div className="modal-chip">INFO</div>
            <div className="modal-title" style={{ marginTop: '0.5rem' }}>Terms & Conditions</div>
            <div className="modal-sub">SUNSTORM FESTIVAL</div>
          </div>
          <div style={{ padding: '0 0.5rem' }}>
            <ul style={{ listStyleType: 'none', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0, margin: 0 }}>
              <li><strong className="gold">Dress code:</strong> Any party wear.</li>
              <li><strong className="gold">Entry Policy:</strong> Entry is valid only with a purchased physical ticket and online ticket with proof.</li>
              <li><strong className="gold">Refund Policy:</strong> Tickets are non-refundable unless the event is cancelled by the organizer.</li>
              <li><strong className="gold">Re-Entry:</strong> Re-entry may not be permitted once you leave the venue.</li>
              <li><strong className="gold">Right of Admission:</strong> The organizer reserves the right to refuse entry.</li>
              <li><strong className="gold">Prohibited Items:</strong> Sharp objects, food, cigarettes and liquor are strictly not allowed.</li>
              <li><strong className="gold">Illegal Substances:</strong> Drugs or any illegal substances are strictly prohibited.</li>
              <li><strong className="gold">Photography Equipment:</strong> No professional camera equipment is allowed unless accredited.</li>
              <li><strong className="gold">Alcohol Policy:</strong> Alcohol will be served only to guests aged 18 and above.</li>
              <li><strong className="gold">Behavior Policy:</strong> Intoxicated or aggressive behavior may result in removal from the venue without refund.</li>
              <li><strong className="gold">Media Consent:</strong> The event may be photographed or filmed, if you do not wish to appear in media coverage please inform staff upon arrival.</li>
              <li><strong className="gold">Personal Belongings:</strong> The organizer is not responsible for any lost or stolen belongings.</li>
              <li><strong className="gold">Event Cancellation:</strong> A full refund will be issued only if the event is officially cancelled and not rescheduled.</li>
              <li><strong className="gold">Ticket Verification:</strong> Tickets must be presented in original physical form and online proof . Damaged, altered, duplicated, or counterfeit tickets will be rejected.</li>
              <li><strong className="gold">Security Check:</strong> All attendees are subject to security screening, including bag checks, before entering the venue.</li>
              <li><strong className="gold">Wristbands / Event Passes:</strong> Any wristband, stamp, or access pass issued at entry must be worn and kept intact throughout the event. Lost or tampered wristbands may result in denied access.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
