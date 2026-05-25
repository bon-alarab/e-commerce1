"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid, Card, CardMedia, CardContent,
  Typography, Container, CircularProgress, Box
} from "@mui/material";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

export default function BrandingPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/brands")
      .then((res) => setBrands(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 4 }}>
        Brands
      </Typography>
      <Grid container spacing={3}>
        {brands.map((b) => (
          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={b._id}>
            <Card
              sx={{
                height: "100%",
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={b.image}
                alt={b.name}
                sx={{ objectFit: "contain", p: 2 }}
              />
              <CardContent>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold", textAlign: "center" }}
                >
                  {b.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}