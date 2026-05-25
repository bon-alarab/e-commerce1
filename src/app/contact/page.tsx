"use client";
import { useState } from "react";
import {
  Container, Typography, Box, TextField,
  Button, Alert, Paper
} from "@mui/material";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 5, borderRadius: 3 }}>
        {/* ✅ fontWeight و mb جوه sx */}
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
          Contact Us
        </Typography>
        {/* ✅ mb جوه sx + ✅ &apos; بدل ' */}
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          We&apos;d love to hear from you!
        </Typography>

        {submitted && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Message sent successfully!
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth label="Name" name="name"
            value={form.name} onChange={handleChange}
            required margin="normal"
          />
          <TextField
            fullWidth label="Email" name="email" type="email"
            value={form.email} onChange={handleChange}
            required margin="normal"
          />
          <TextField
            fullWidth label="Message" name="message"
            value={form.message} onChange={handleChange}
            required multiline rows={4} margin="normal"
          />
          <Button
            type="submit" variant="contained"
            fullWidth size="large" sx={{ mt: 2 }}
          >
            Send Message
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}