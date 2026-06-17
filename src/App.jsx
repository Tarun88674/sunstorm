import { useState, lazy, Suspense } from 'react';
import Background   from './components/Background';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Lineup       from './components/Lineup';
import VenueMap     from './components/VenueMap';
import Tickets      from './components/Tickets';
import Footer       from './components/Footer';

const BookingModal = lazy(() => import('./components/BookingModal'));
const TermsModal   = lazy(() => import('./components/TermsModal'));

const TIERS = [
  {
    tier: 'General',
    price: 1000,
    id: '6a2e7b310c17273d5685f0b3',
    best: false,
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
    best: false,
    features: ['VIP Lounge Access', 'Premium Front Row/Viewing Area', 'Priority Entry', 'Premium Concert Experience', 'VIP Wristband', 'Welcome Drink'],
  },
];

export default function App() {
  const [activeTier, setActiveTier] = useState(null);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const openModal = tier => setActiveTier(tier);
  const closeModal = () => setActiveTier(null);
  
  const handleBuyClick = () => {
    document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Background />
      <Navbar onBuyClick={handleBuyClick} />
      <Hero onTicketClick={handleBuyClick} />
      <About />
      <Lineup />
      <VenueMap />
      <Tickets tiers={TIERS} onBook={openModal} />
      <Footer onOpenTerms={() => setIsTermsOpen(true)} />
      <Suspense fallback={null}>
        {activeTier && <BookingModal tier={activeTier} onClose={closeModal} />}
        {isTermsOpen && <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />}
      </Suspense>
    </>
  );
}
