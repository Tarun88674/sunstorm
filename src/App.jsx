import { useState } from 'react';
import Background   from './components/Background';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Lineup       from './components/Lineup';
import Tickets      from './components/Tickets';
import BookingModal from './components/BookingModal';
import Footer       from './components/Footer';

export default function App() {
  const [activeTier, setActiveTier] = useState(null);

  const openModal  = tier => setActiveTier(tier);
  const closeModal = ()   => setActiveTier(null);

  // Default VIP tier when "Buy Now" is clicked without a specific tier
  const defaultTier = { block:'B', tier:'VIP Access', price:1499 };

  return (
    <>
      <Background />
      <Navbar onBuyClick={() => openModal(defaultTier)} />
      <Hero   onTicketClick={() => openModal(defaultTier)} />
      <About />
      <Lineup />
      <Tickets onBook={openModal} />
      <Footer />
      <BookingModal tier={activeTier} onClose={closeModal} />
    </>
  );
}
