import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import ProductCard from "./ProductCard";

const products = [
  { name: "Smartphone", price: 15000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80" },
  { name: "Laptop", price: 75000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80" },
  { name: "Bluetooth Speaker", price: 3500, image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=500&q=80" },
  { name: "Gaming Console", price: 40000, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=500&q=80" },
];

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(to bottom, #f8f9fa, #e0e7ff)", py: 6 }}>
      <Container>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 6, color: "#1e3a8a", textShadow: "1px 1px 3px rgba(0,0,0,0.2)" }}
        >
          Explore Our Premium Products
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {products.map((product) => (
            <Grid item key={product.name} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
