import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import { Users, Star, IndianRupee } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: <Users />,
      number: "55,000+",
      label: "AI Consultations",
    },
    {
      icon: <Star />,
      number: "90,000+",
      label: "Accurate Diagnoses",
    },
    {
      icon: <IndianRupee />,
      number: "₹5.1 Crore",
      label: "Healthcare Costs Saved",
    },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Container>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 3,
                }}
              >
                <IconButton
                  sx={{
                    bgcolor: "secondary.main",
                    color: "white",
                    mb: 2,
                    "&:hover": { bgcolor: "secondary.dark" },
                  }}
                >
                  {stat.icon}
                </IconButton>
                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: "2rem", md: "2.5rem" },
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
