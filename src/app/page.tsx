import { Box, Typography, Button, Container, Grid, Paper } from "@mui/material";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
          color: "white",
          py: 8,
        }}
      >
        <Container>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
            }}
          >
            {/* النص */}
            <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
              <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
                Welcome to Our Store
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Discover the best products from top brands
              </Typography>
              <Link href="/products" style={{ textDecoration: "none" }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: "white",
                    color: "primary.main",
                    fontWeight: "bold",
                    "&:hover": { bgcolor: "#f0f0f0" },
                  }}
                >
                  Shop Now
                </Button>
              </Link>
            </Box>

            {/* الصورة */}
            <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <Image
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500"
                alt="Shopping"
                width={500}
                height={400}
                style={{
                  borderRadius: "16px",
                  objectFit: "cover",
                  width: "100%",
                  maxWidth: "500px",
                  height: "auto",
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features */}
      <Container sx={{ py: 8 }}>
        <Typography
          variant="h4"
          sx={{ textAlign: "center", fontWeight: "bold", mb: 6 }}
        >
          Why Choose Us?
        </Typography>
        <Grid container spacing={4}>
          {[
            { title: "Free Shipping", desc: "On orders over 500 EGP" },
            { title: "Top Brands", desc: "Only authentic products" },
            { title: "Easy Returns", desc: "30-day return policy" },
          ].map((f) => (
            <Grid size={{ xs: 12, md: 4 }} key={f.title}>
              <Paper elevation={2} sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                  {f.title}
                </Typography>
                <Typography color="text.secondary">{f.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}