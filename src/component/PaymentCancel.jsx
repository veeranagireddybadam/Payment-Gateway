import React from "react";
import { Typography, Container } from "@mui/material";

export default function PaymentCancel() {
  return (
    <Container sx={{ mt: 5, textAlign: "center" }}>
      <Typography variant="h4" color="error">
        Payment Cancelled. Try again!
      </Typography>
    </Container>
  );
}
