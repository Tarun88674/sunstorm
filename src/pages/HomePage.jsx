import Background from '../components/Background';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Lineup from '../components/Lineup';
import DJStage from '../components/DJStage';
import Tickets from '../components/Tickets';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { TICKET_CATEGORIES } from '../config/ticketCategories';

const DEFAULT_EVENT_ID = import.meta.env.VITE_EVENT_ID ?? 'sunstorm-2026';
const CATEGORY_BY_TIER = {
  D: '6a270fe9e342725caa22c7ac',
  C: '6a270fdce342725caa22c7ab',
  B: TICKET_CATEGORIES[0].value,
  A: TICKET_CATEGORIES[0].value,
};

function buildCheckoutState(tier = {}) {
  return {
    eventId: DEFAULT_EVENT_ID,
    categoryId: CATEGORY_BY_TIER[tier.block] ?? TICKET_CATEGORIES[0].value,
    categoryName: tier.tier ?? 'VIP',
    quantity: tier.quantity ?? 1,
    tierName: tier.tier ?? 'VIP Access',
    price: tier.price ?? 1499,
  };
}

export default function HomePage() {
  const navigate = useNavigate();

  const openCheckout = tier => {
    navigate('/checkout', { state: buildCheckoutState(tier) });
  };

  return (
    <>
      <Background />
      <Navbar onBuyClick={() => openCheckout()} />
      <Hero onTicketClick={() => openCheckout()} />
      <About />
      <Lineup />
      <DJStage />
      <Tickets onBook={tier => openCheckout(tier)} />
      <Footer />
    </>
  );
}
