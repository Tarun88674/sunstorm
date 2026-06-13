import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CREATE_PAYMENT_ORDER } from '../graphql/operations';
import { loadRazorpayScript, openCheckout } from '../hooks/useRazorpay';

type TicketCheckoutProps = {
  eventId: string;
  categoryId: string;
  quantity: number;
  customerName: string;
  phone: string;
  email: string;
};

type SnackbarState = {
  open: boolean;
  message: string;
  severity: 'success' | 'info' | 'warning' | 'error';
};

const initialSnackbarState: SnackbarState = {
  open: false,
  message: '',
  severity: 'info',
};

export default function TicketCheckout({
  eventId,
  categoryId,
  quantity,
  customerName,
  phone,
  email,
}: TicketCheckoutProps) {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState<SnackbarState>(initialSnackbarState);
  const [createPaymentOrder, { loading }] = useMutation(CREATE_PAYMENT_ORDER);

  const openSnackbar = (message: string, severity: SnackbarState['severity']) => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleCheckout = async () => {
    try {
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!razorpayKey) {
        throw new Error('Razorpay key is not configured');
      }

      const result = await createPaymentOrder({
        variables: {
          eventId,
          categoryId,
          quantity,
          customerName,
          phone,
          email,
        },
      });

      const order = result.data?.createPaymentOrder;

      if (!order?.orderId || !order.amount || !order.currency) {
        throw new Error('Payment order was not created');
      }

      sessionStorage.setItem('pendingRazorpayOrderId', order.orderId);

      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error('Unable to load Razorpay checkout');
      }

      await openCheckout({
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        orderId: order.orderId,
        name: 'Event Booking',
        description: 'Ticket Booking',
        prefill: {
          name: customerName,
          contact: phone,
          email,
        },
        theme: {
          color: '#1976d2',
        },
        handler(response) {
          console.log(response.razorpay_payment_id);
          console.log(response.razorpay_order_id);
          console.log(response.razorpay_signature);
          sessionStorage.setItem('pendingRazorpayOrderId', response.razorpay_order_id);
          navigate('/payment-processing');
        },
        onPaymentFailed: () => {
          openSnackbar('Payment failed', 'error');
        },
        onCheckoutClosed: () => {
          openSnackbar('Payment cancelled', 'warning');
        },
      });
    } catch (error) {
      openSnackbar(error instanceof Error ? error.message : 'Payment failed', 'error');
    }
  };

  return (
    <>
      <Card
        elevation={0}
        sx={{
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.08)',
          background:
            'linear-gradient(180deg, rgba(7, 16, 40, 0.95), rgba(3, 8, 22, 0.95))',
          color: '#fff',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={2.5}>
            <Box>
              <Typography
                variant="overline"
                sx={{ color: '#f4d35e', letterSpacing: 3, fontWeight: 700 }}
              >
                Complete Your Booking
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5 }}>
                Event Booking
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.68)', mt: 1 }}>
                Review your booking details and continue to Razorpay checkout.
              </Typography>
            </Box>

            <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

            <Stack spacing={1}>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Event ID: <strong>{eventId}</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Category ID: <strong>{categoryId}</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Quantity: <strong>{quantity}</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Customer: <strong>{customerName}</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Phone: <strong>{phone}</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Email: <strong>{email}</strong>
              </Typography>
            </Stack>

            <Button
              variant="contained"
              size="large"
              onClick={handleCheckout}
              disabled={loading}
              sx={{
                mt: 1,
                borderRadius: 999,
                py: 1.4,
                fontWeight: 800,
                letterSpacing: 1.3,
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #1565c0, #42a5f5)',
              }}
            >
              {loading ? 'Creating Order...' : 'Pay with Razorpay'}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={closeSnackbar}>
        <Alert onClose={closeSnackbar} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
