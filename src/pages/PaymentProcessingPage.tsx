import { useEffect, useState } from 'react';
import { useQuery } from '@apollo/client/react';
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { GET_PAYMENT_STATUS } from '../graphql/operations';

const POLL_INTERVAL = 5000;

export default function PaymentProcessingPage() {
  const navigate = useNavigate();
  const [orderId] = useState(() => sessionStorage.getItem('pendingRazorpayOrderId') ?? '');

  const { data, error } = useQuery(GET_PAYMENT_STATUS, {
    variables: { razorpayOrderId: orderId },
    skip: !orderId,
    pollInterval: POLL_INTERVAL,
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    const status = data?.getPaymentStatus?.status;

    if (status === 'PAID' && orderId) {
      navigate(`/booking-success/${orderId}`, { replace: true });
    }
  }, [data, navigate, orderId]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 8,
        background:
          'radial-gradient(circle at top, rgba(65, 105, 225, 0.16), transparent 35%), linear-gradient(180deg, #020818, #040b1f 60%, #020818)',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            background: 'rgba(6, 13, 33, 0.92)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#fff',
            textAlign: 'center',
          }}
        >
          <Stack spacing={3} alignItems="center">
            <CircularProgress color="inherit" />
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                Payment received. Your booking is being processed.
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.68)', mt: 1 }}>
                We check the backend every 5 seconds for the webhook update.
              </Typography>
            </Box>
            {error ? (
              <Alert severity="error" sx={{ width: '100%' }}>
                Unable to check payment status right now.
              </Alert>
            ) : null}
            {!orderId ? (
              <Alert severity="warning" sx={{ width: '100%' }}>
                No pending Razorpay order was found.
              </Alert>
            ) : null}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
