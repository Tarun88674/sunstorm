import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import TicketCheckout from '../components/TicketCheckout';
import { TICKET_CATEGORIES } from '../config/ticketCategories';

type CheckoutLocationState = {
  eventId?: string;
  categoryId?: string;
  categoryName?: string;
  quantity?: number;
  tierName?: string;
  price?: number;
};

const DEFAULT_EVENT_ID = import.meta.env.VITE_EVENT_ID ?? 'sunstorm-2026';

export default function CheckoutPage() {
  const location = useLocation();
  const bookingState = (location.state ?? {}) as CheckoutLocationState;

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(bookingState.quantity ?? 1);
  const [categoryId, setCategoryId] = useState(
    bookingState.categoryId ?? bookingState.categoryName ?? TICKET_CATEGORIES[0].value,
  );
  const [submitted, setSubmitted] = useState(false);

  const checkoutDetails = useMemo(
    () => ({
      eventId: bookingState.eventId ?? DEFAULT_EVENT_ID,
      categoryId: categoryId || bookingState.categoryId || bookingState.categoryName || TICKET_CATEGORIES[0].value,
      quantity,
      tierName: bookingState.tierName ?? 'VIP Access',
      price: bookingState.price ?? 1499,
    }),
    [bookingState, categoryId, quantity],
  );

  const canContinue =
    customerName.trim().length > 0 &&
    phone.trim().length > 0 &&
    email.trim().length > 0;

  const selectedCategory =
    TICKET_CATEGORIES.find(category => category.value === categoryId) ?? TICKET_CATEGORIES[0];

  const handleSubmit = event => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 4, md: 8 },
        background:
          'radial-gradient(circle at top, rgba(65, 105, 225, 0.18), transparent 35%), linear-gradient(180deg, #020818, #040b1f 60%, #020818)',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#f4d35e', letterSpacing: 4, fontWeight: 700 }}
            >
              Complete Your Booking
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: '#fff',
                fontWeight: 900,
                mt: 1,
                fontSize: { xs: '2.2rem', md: '3.4rem' },
              }}
            >
              Finalize your SUNSTORM ticket
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.72)', mt: 1 }}>
              Add your contact details, then continue to Razorpay checkout.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 4,
                  background: 'rgba(6, 13, 33, 0.92)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#fff',
                }}
              >
                <Stack spacing={2}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Booking Summary
                  </Typography>
                  <Alert severity="info" variant="outlined" sx={{ borderColor: 'rgba(66,165,245,0.5)' }}>
                    Webhook is the source of truth. We only create the Razorpay order here.
                  </Alert>
                  <Stack spacing={1}>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      Tier: <strong>{checkoutDetails.tierName}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      Category ID: <strong>{categoryId}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      Quantity: <strong>{quantity}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      Event ID: <strong>{checkoutDetails.eventId}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      Estimated total: <strong>Rs. {(selectedCategory.price * quantity).toLocaleString('en-IN')}</strong>
                    </Typography>
                  </Stack>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} md={7}>
              <Paper
                component="form"
                onSubmit={handleSubmit}
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 4,
                  background: 'rgba(6, 13, 33, 0.92)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 800 }}>
                      Customer Details
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>
                      These details will be sent to the order creation mutation.
                    </Typography>
                  </Box>

                  <TextField
                    label="Customer name"
                    value={customerName}
                    onChange={event => setCustomerName(event.target.value)}
                    fullWidth
                    required
                    variant="filled"
                    InputProps={{ style: { color: '#fff' } }}
                    InputLabelProps={{ style: { color: 'rgba(255,255,255,0.72)' } }}
                  />
                  <TextField
                    label="Phone"
                    value={phone}
                    onChange={event => setPhone(event.target.value)}
                    fullWidth
                    required
                    variant="filled"
                    InputProps={{ style: { color: '#fff' } }}
                    InputLabelProps={{ style: { color: 'rgba(255,255,255,0.72)' } }}
                  />
                  <TextField
                    label="Email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    fullWidth
                    required
                    type="email"
                    variant="filled"
                    InputProps={{ style: { color: '#fff' } }}
                    InputLabelProps={{ style: { color: 'rgba(255,255,255,0.72)' } }}
                  />

                  <TextField
                    select
                    label="Quantity"
                    value={quantity}
                    onChange={event => setQuantity(Number(event.target.value))}
                    fullWidth
                    required
                    variant="filled"
                    helperText="Choose how many tickets to book."
                    FormHelperTextProps={{
                      sx: { color: 'rgba(255,255,255,0.55)', ml: 0 },
                    }}
                    InputProps={{ style: { color: '#fff' } }}
                    InputLabelProps={{ style: { color: 'rgba(255,255,255,0.72)' } }}
                  >
                    {[1, 2, 3, 4, 5].map(option => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    select
                    label="Ticket category"
                    value={categoryId}
                    onChange={event => setCategoryId(event.target.value)}
                    fullWidth
                    required
                    variant="filled"
                    helperText={
                      selectedCategory.note ??
                      `Selected category ID will be sent to the createPaymentOrder mutation.`
                    }
                    FormHelperTextProps={{
                      sx: { color: 'rgba(255,255,255,0.55)', ml: 0 },
                    }}
                    InputProps={{ style: { color: '#fff' } }}
                    InputLabelProps={{ style: { color: 'rgba(255,255,255,0.72)' } }}
                  >
                    {TICKET_CATEGORIES.map(category => (
                      <MenuItem key={category.value} value={category.value}>
                        {category.label} - Rs. {category.price.toLocaleString('en-IN')}
                      </MenuItem>
                    ))}
                  </TextField>

                  <Button
                    type="submit"
                    variant="outlined"
                    sx={{
                      alignSelf: 'flex-start',
                      borderRadius: 999,
                      px: 3,
                      py: 1.2,
                      fontWeight: 800,
                      color: '#f4d35e',
                      borderColor: 'rgba(244, 211, 94, 0.5)',
                    }}
                  >
                    Review and Continue
                  </Button>

                  {submitted && canContinue ? (
                    <TicketCheckout
                      eventId={checkoutDetails.eventId}
                      categoryId={categoryId}
                      quantity={quantity}
                      customerName={customerName}
                      phone={phone}
                      email={email}
                    />
                  ) : (
                    <Alert severity="info" variant="outlined">
                      Fill in the details above to enable Razorpay checkout.
                    </Alert>
                  )}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
