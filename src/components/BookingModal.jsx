import { useState, useEffect, useRef } from 'react';
import { useMutation } from '@apollo/client/react';
import { CREATE_PAYMENT_ORDER, VERIFY_PAYMENT } from '../graphql/operations';
import { loadRazorpayScript, openCheckout } from '../hooks/useRazorpay';
import { generateTicketPdf } from '../lib/generateTicketPdf';

const EVENT_ID = import.meta.env.VITE_EVENT_ID;
const RAZORPAY_KEY_RAW = import.meta.env.VITE_RAZORPAY_KEY_ID;
const RAZORPAY_KEY = RAZORPAY_KEY_RAW
  ? RAZORPAY_KEY_RAW
      .replace(/\u0422/g, 'T') // Cyrillic capital Te
      .replace(/\u0442/g, 't')
      .replace(/\u0410/g, 'A') // Cyrillic capital A
      .replace(/\u0430/g, 'a')
  : '';

const PHONE_PREFIX = '+91';
const EVENT_DATE = '27/6/2026, 6:00 PM';
const EVENT_VENUE = 'Genesis Retreat Resort, NH4 Davangere';

function normalizePhone(value) {
  const cleaned = value.replace(/[^0-9+]/g, '');
  if (cleaned === '' || cleaned === '+') return PHONE_PREFIX;
  if (cleaned.startsWith(PHONE_PREFIX)) {
    return PHONE_PREFIX + cleaned.slice(PHONE_PREFIX.length).replace(/^\+/, '');
  }
  if (cleaned.startsWith('+')) {
    return PHONE_PREFIX + cleaned.slice(1);
  }
  return PHONE_PREFIX + cleaned;
}

export default function BookingModal({ tier, onClose }) {
  const [qty, setQty] = useState(1);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: PHONE_PREFIX });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [createPaymentOrder] = useMutation(CREATE_PAYMENT_ORDER);
  const [verifyPayment] = useMutation(VERIFY_PAYMENT);
  const submittingRef = useRef(false);

  useEffect(() => {
    setQty(1);
    setSuccess(false);
    setForm({ firstName: '', lastName: '', email: '', phone: PHONE_PREFIX });
    setError('');
    setProcessing(false);
    setGeneratingPdf(false);
    submittingRef.current = false;
  }, [tier]);

  if (!tier) return null;

  const subtotal = tier.price * qty;
  const platformFee = Math.round(subtotal * 0.02);
  const total = subtotal + platformFee;
  const fmt = n => n.toLocaleString('en-IN');
  const categoryId = tier.id;

  const handleSubmit = async e => {
    e.preventDefault();

    // Prevent double submission
    if (submittingRef.current) return;
    submittingRef.current = true;

    setError('');
    setProcessing(true);

    if (!EVENT_ID) {
      setError('Event ID is not configured');
      setProcessing(false);
      submittingRef.current = false;
      return;
    }

    if (!RAZORPAY_KEY) {
      setError('Razorpay key is not configured');
      setProcessing(false);
      submittingRef.current = false;
      return;
    }

    if (!categoryId) {
      setError('Ticket category is not configured');
      setProcessing(false);
      submittingRef.current = false;
      return;
    }

    try {
      const phoneForMutation = (form.phone || '').toString().replace(/^\+/, '');
      const customerName = `${form.firstName} ${form.lastName}`.trim();

      const result = await createPaymentOrder({
        variables: {
          eventId: EVENT_ID,
          categoryId: categoryId,
          quantity: qty,
          customerName,
          phone: phoneForMutation,
          email: form.email,
        },
      });

      const order = result.data?.createPaymentOrder;
      if (!order?.orderId || !order.amount || !order.currency) {
        console.error('createPaymentOrder result', result);
        const detail = result.errors?.map(err => err.message).join(', ') || JSON.stringify(result.data);
        throw new Error(`Unable to create payment order${detail ? `: ${detail}` : ''}`);
      }

      sessionStorage.setItem('pendingRazorpayOrderId', order.orderId);

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error('Unable to load Razorpay checkout');
      }

      // DB prices already include 2% platform fee, use backend order amount
      const checkoutAmount = Math.round(order.amount * 100);

      await openCheckout({
        key: RAZORPAY_KEY,
        amount: checkoutAmount,
        currency: order.currency,
        orderId: order.orderId,
        name: 'SUNSTORM Booking',
        description: `${tier.tier} ticket booking`,
        prefill: {
          name: customerName,
          contact: form.phone,
          email: form.email,
        },
        theme: {
          color: '#f4d35e',
        },
        async handler(response) {
          // Payment successful — generate PDF before showing success
          setGeneratingPdf(true);
          try {
            // First, trigger verifyPayment resolver
            try {
              await verifyPayment({
                variables: {
                  razorpayOrderId: order.orderId,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                },
              });
            } catch (e) {
              console.warn('verifyPayment mutation failed:', e);
            }

            // Now, poll for the actual tickets generated by the webhook Lambda
            let tickets = [];
            const pollerUrl = import.meta.env.VITE_TICKET_POLLER_URL || 'https://3isqc4wwjojmckiab2t2gtpoya0ooatw.lambda-url.ap-south-1.on.aws/';
            const url = `${pollerUrl}?orderId=${order.orderId}`;

            // Poll for up to 30 attempts (approx 45 seconds total)
            for (let attempt = 1; attempt <= 30; attempt++) {
              try {
                console.log(`Polling Lambda for tickets, attempt ${attempt}...`);
                const res = await fetch(url);
                if (res.ok) {
                  const data = await res.json();
                  if (data.tickets && data.tickets.length >= qty) {
                    tickets = data.tickets;
                    console.log('Tickets retrieved successfully via poller Lambda:', tickets);
                    break;
                  }
                }
              } catch (pollErr) {
                console.warn('Error fetching ticket data from poller Lambda:', pollErr);
              }
              // Wait 1.5 seconds before next poll
              await new Promise(resolve => setTimeout(resolve, 1500));
            }

            if (!tickets || tickets.length < qty) {
              throw new Error('We are still generating your ticket numbers. They will be sent to your phone/email shortly.');
            }

            // Generate the PDF using the correct/proper ticket numbers
            await generateTicketPdf({
              orderId: order.orderId,
              customerName,
              email: form.email,
              phone: form.phone,
              ticketType: tier.tier,
              quantity: qty,
              subtotal,
              platformFee,
              total,
              eventDate: EVENT_DATE,
              eventVenue: EVENT_VENUE,
              tickets: tickets.slice(0, qty),
            });

            setGeneratingPdf(false);
            setSuccess(true);
            setProcessing(false);
          } catch (err) {
            console.error('Ticket generation/PDF error:', err);
            setError(err instanceof Error ? err.message : 'Failed to retrieve generated tickets');
            setGeneratingPdf(false);
            setProcessing(false);
            submittingRef.current = false;
          }
        },
        onPaymentFailed: response => {
          setError(response.error?.description || 'Payment failed');
          setProcessing(false);
          submittingRef.current = false;
        },
        onCheckoutClosed: () => {
          setError('Payment was cancelled');
          setProcessing(false);
          submittingRef.current = false;
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
      setProcessing(false);
      submittingRef.current = false;
    }
  };

  return (
    <div className={`overlay${tier ? ' on' : ''}`} onClick={e => e.target.classList.contains('overlay') && !generatingPdf && onClose()}>
      <div className="modal">
        {!generatingPdf && <button className="modal-close" onClick={onClose}>✕</button>}
        
        <div className="modal-inner">
          {generatingPdf ? (
            <div className="success-screen">
              <div className="pdf-spinner" />
              <div className="success-title" style={{ fontSize: '1.2rem' }}>Generating Your Ticket...</div>
              <p className="success-text">Please wait while we prepare your ticket PDF.</p>
            </div>
          ) : !success ? (
            <>
              <div style={{ marginBottom: '2rem' }}>
                <div className="modal-chip">{tier.tier} TICKET</div>
                <div className="modal-title">Complete Your Booking</div>
                <div className="modal-sub">SUNSTORM · ₹{fmt(tier.price)} per {tier.tier === 'Couple' ? 'couple' : 'person'}</div>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="fg">
                    <label>First Name</label>
                    <input
                      type="text"
                      placeholder="Rahul"
                      required
                      value={form.firstName}
                      onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))}
                    />
                  </div>
                  <div className="fg">
                    <label>Last Name</label>
                    <input
                      type="text"
                      placeholder="Sharma"
                      required
                      value={form.lastName}
                      onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="fg">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    required
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div className="fg">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    required
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: normalizePhone(e.target.value) }))}
                  />
                </div>
                <div className="form-row">
                  <div className="fg">
                    <label>Ticket Type</label>
                    <input type="text" value={`${tier.tier}`} readOnly style={{ color: 'var(--gold)' }} />
                  </div>
                  <div className="fg">
                    <label>Quantity</label>
                    <select value={qty} onChange={e => setQty(Number(e.target.value))}>
                      {[1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
                <div className="price-breakdown">
                  <div className="price-row">
                    <span className="price-row-label">Subtotal ({qty} × ₹{fmt(tier.price)})</span>
                    <span className="price-row-val">₹{fmt(subtotal)}</span>
                  </div>
                  <div className="price-row">
                    <span className="price-row-label">Platform Fee (2%)</span>
                    <span className="price-row-val">₹{fmt(platformFee)}</span>
                  </div>

                  <div className="price-row-divider" />
                  <div className="price-row total-row">
                    <span className="total-label">Total Amount</span>
                    <span className="total-val">₹{fmt(total)}</span>
                  </div>
                </div>
                {error && <div className="form-error" style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{error}</div>}
                <button type="submit" className="modal-btn" disabled={processing}>
                  {processing ? 'Processing...' : `Confirm & Pay ₹${fmt(total)} →`}
                </button>
              </form>
            </>
          ) : (
            <div className="success-screen">
              <div className="success-icon">✓</div>
              <div className="success-title">You're In!</div>
              <p className="success-text">Booking confirmed & ticket downloaded.<br />See you at SUNSTORM!</p>
              <button
                className="modal-btn"
                style={{ marginTop: '1.5rem' }}
                onClick={onClose}
              >
                Continue to Website →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
