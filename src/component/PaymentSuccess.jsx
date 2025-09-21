import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Typography, Container, CircularProgress, Card, CardContent } from "@mui/material";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id"); // Must match Stripe query param
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID found in URL");
      setLoading(false);
      return;
    }

    const fetchPayment = async () => {
      try {
        const res = await fetch(`http://localhost:8080/product/v1/payment-success?session_id=${sessionId}`, {
          method: "POST",
        });

        if (!res.ok) throw new Error(`Backend error: ${res.status}`);
        const data = await res.json();
        setPayment(data);
      } catch (err) {
        console.error("Error saving payment:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayment();
  }, [sessionId]);

  if (loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Processing payment...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5" color="error">
          {error}
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 5, textAlign: "center" }}>
      {payment ? (
        <Card sx={{ maxWidth: 500, mx: "auto", boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              ✅ Payment Successful
            </Typography>
            <Typography variant="body1">Transaction ID: {payment.transactionId}</Typography>
            <Typography variant="body1">Product: {payment.productName}</Typography>
            <Typography variant="body1">Quantity: {payment.quantity}</Typography>
            <Typography variant="body1">
              Amount Paid: ₹{(payment.amount / 100).toFixed(2)} {payment.currency.toUpperCase()}
            </Typography>
            <Typography variant="body1">Status: {payment.paymentStatus}</Typography>
          </CardContent>
        </Card>
      ) : (
        <Typography variant="h5" color="error">
          Failed to fetch payment details
        </Typography>
      )}
    </Container>
  );
}
