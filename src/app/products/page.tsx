"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid, Card, CardMedia, CardContent,
  Typography, Container, CircularProgress, Box
} from "@mui/material";

interface Product {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
  category: { name: string };
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then((res) => setProducts(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      // ✅ display و mt جوه sx
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Container sx={{ py: 6 }}>
      {/* ✅ fontWeight و mb جوه sx */}
      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 4 }}>
        Products
      </Typography>
      <Grid container spacing={3}>
        {products.map((p) => (
          // ✅ Grid v6: size بدل item xs sm md
          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={p._id}>
            <Card
              sx={{
                height: "100%",
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={p.imageCover}
                alt={p.title}
                sx={{ objectFit: "contain", p: 1 }}
              />
              <CardContent>
                {/* ✅ fontWeight جوه sx */}
                <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {p.category?.name}
                </Typography>
                <Typography
                  variant="subtitle1"
                  color="primary"
                  sx={{ fontWeight: "bold" }}
                >
                  {p.price} EGP
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}