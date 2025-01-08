import {
  Box,
  Button,
  Container,
  Grid2 as Grid,
  Typography,
  useTheme,
} from "@mui/material";
import { Bot, Zap } from "lucide-react";

export default function HeroSection() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        background:
          "linear-gradient(45deg, rgba(229,0,125,0.1) 0%, rgba(229,0,125,0.05) 100%)",
        pt: { xs: 4, sm: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 2, md: 4 }} alignItems="center">
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 2,
                  justifyContent: { xs: "center", md: "flex-start" },
                }}
              >
                <Bot size={24} color={theme.palette.secondary.main} />
                <Typography variant="subtitle1" color="secondary.main">
                  AI-Powered Healthcare
                </Typography>
              </Box>
              <Typography variant="h1" sx={{ mb: 2 }}>
                Experience the future of healthcare with AI agents
              </Typography>
              <Typography
                variant="body1"
                sx={{ mb: 3, color: "text.secondary" }}
              >
                Our AI-powered health assistants provide 24/7 support, instant
                consultations, and personalized care recommendations.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Button variant="contained" color="primary" startIcon={<Zap />}>
                  Try AI Consultation
                </Button>
                <Button variant="contained" color="secondary">
                  Meet Our Agents
                </Button>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            order={{ xs: 1, md: 2 }}
            sx={{ mb: { xs: 4, md: 0 } }}
          >
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80"
              alt="AI in Healthcare"
              sx={{
                width: "100%",
                borderRadius: 4,
                boxShadow: 3,
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
