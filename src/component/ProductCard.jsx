import React, { useState } from "react";
import { Card, CardMedia, CardContent, Typography, Button, Box, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51S9KuyEDG1ogcXacRYCmxna8I6AqD1ZhWIZulwGUHtizCqb25O5uaPI5gfszr7rOdDE6F18JkKUFL8fzy99uHF7W00yOlLsZma"
);

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => quantity > 1 && setQuantity(quantity - 1);

  const handleCheckout = async () => {
    try {
      const response = await fetch("http://localhost:8080/product/v1/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          amount: product.price * 100,
          quantity,
          currency: "INR",
        }),
      });

      if (!response.ok) throw new Error(`Checkout session creation failed: ${response.status}`);

      const { sessionId } = await response.json();
      const stripe = await stripePromise;
      const { error } = await stripe.redirectToCheckout({ sessionId });

      if (error) console.error("Stripe checkout error:", error.message);
    } catch (error) {
      console.error("Checkout error:", error);
    }
  };

  const totalPrice = ((product.price * quantity) / 100).toFixed(2);

  return (
    <Card
      sx={{
        maxWidth: 320,
        borderRadius: 4,
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 12px 25px rgba(0,0,0,0.25)",
        },
        background: "#ffffff",
      }}
    >
      <CardMedia
        component="img"
        height="220"
        image={product.image}
        alt={product.name}
        sx={{
          objectFit: "cover",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          transition: "transform 0.3s",
          "&:hover": { transform: "scale(1.05)" },
        }}
      />
      <CardContent sx={{ textAlign: "center", py: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
          {product.name}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 2, fontSize: 16, letterSpacing: "0.5px" }}
        >
          Price: <strong>${totalPrice}</strong>
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 3, gap: 1 }}>
          <IconButton
            onClick={decrement}
            sx={{ border: "1px solid #1976d2", color: "#1976d2", "&:hover": { backgroundColor: "#e3f2fd" } }}
          >
            <RemoveIcon />
          </IconButton>

          <TextField
            value={quantity}
            size="small"
            inputProps={{ style: { textAlign: "center" }, readOnly: true }}
            sx={{
              width: 50,
              "& .MuiInputBase-root": { borderRadius: 2, backgroundColor: "#f5f5f5", py: 0.5 },
            }}
          />

          <IconButton
            onClick={increment}
            sx={{ border: "1px solid #1976d2", color: "#1976d2", "&:hover": { backgroundColor: "#e3f2fd" } }}
          >
            <AddIcon />
          </IconButton>
        </Box>

        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleCheckout}
          sx={{
            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
            "&:hover": { background: "linear-gradient(90deg, #1565c0, #1e88e5)" },
            fontWeight: "bold",
            py: 1.5,
            borderRadius: 2,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Checkout
        </Button>
      </CardContent>
    </Card>
  );
}
