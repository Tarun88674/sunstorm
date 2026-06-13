import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import CheckoutPage from './pages/CheckoutPage.tsx';
import PaymentProcessingPage from './pages/PaymentProcessingPage.tsx';
import BookingSuccessPage from './pages/BookingSuccessPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/payment-processing" element={<PaymentProcessingPage />} />
      <Route path="/booking-success/:orderId" element={<BookingSuccessPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
