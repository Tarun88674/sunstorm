import { useQuery } from "@apollo/client/react";
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { GET_BOOKING_BY_ORDER_ID } from "../graphql/operations";

export default function BookingSuccessPage() {
  const { orderId } = useParams();

  const { data, loading, error } = useQuery(GET_BOOKING_BY_ORDER_ID, {
    variables: { razorpayOrderId: orderId ?? "" },
    skip: !orderId,
    fetchPolicy: "network-only",
  });

  const booking = data?.getBookingByOrderId;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 8,
        background:
          "radial-gradient(circle at top, rgba(46, 204, 113, 0.12), transparent 35%), linear-gradient(180deg, #020818, #040b1f 60%, #020818)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            background: "rgba(6, 13, 33, 0.92)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#fff",
            textAlign: "center",
          }}
        >
          {loading ? (
            <Stack spacing={2} alignItems="center">
              <CircularProgress color="inherit" />
              <Typography>Loading booking details...</Typography>
            </Stack>
          ) : null}

          {!loading ? (
            <Stack spacing={2.5}>
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: "#f4d35e", letterSpacing: 4 }}
                >
                  Booking Success
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                  Your booking is confirmed
                </Typography>
              </Box>

              {error ? (
                <Alert severity="error">Unable to load booking details.</Alert>
              ) : null}

              {booking ? (
                <Stack spacing={1}>
                  <Typography variant="body1">
                    Booking Number: <strong>{booking.bookingNumber}</strong>
                  </Typography>
                  <Typography variant="body1">
                    Customer Name: <strong>{booking.customerName}</strong>
                  </Typography>
                  {/* <Typography variant="body1">
                    Ticket Count: <strong>{booking.ticketCount}</strong>
                  </Typography> */}
                </Stack>
              ) : null}

              {!error && !booking && orderId ? (
                <Alert severity="info">
                  Waiting for booking data from the backend.
                </Alert>
              ) : null}

              <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                Tickets will be delivered shortly.
              </Typography>
            </Stack>
          ) : null}
        </Paper>
      </Container>
    </Box>
  );
}
