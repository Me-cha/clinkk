import { Box, Card, Container, Typography, IconButton } from "@mui/material";
import {
  Zap,
  Brain,
  Shield,
  Heart,
  Clock,
  Lock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Zap size={32} />,
      title: "Instant Analysis",
      description: "Get immediate insights from your documents within seconds",
    },
    {
      icon: <Brain size={32} />,
      title: "Smart Processing",
      description: "Advanced AI algorithms extract key information accurately",
    },
    {
      icon: <Shield size={32} />,
      title: "Secure & Private",
      description: "Enterprise-grade security for your sensitive documents",
    },
    {
      icon: <Heart size={32} />,
      title: "User Friendly",
      description: "Intuitive interface designed for seamless experience",
    },
    {
      icon: <Clock size={32} />,
      title: "24/7 Available",
      description: "Access our AI tools whenever you need them",
    },
    {
      icon: <Lock size={32} />,
      title: "Data Protection",
      description: "Your documents are encrypted and safely processed",
    },
  ];

  const CustomPrevArrow = ({ onClick }) => (
    <IconButton
      onClick={onClick}
      sx={{
        position: "absolute",
        left: { xs: -16, md: -32 },
        zIndex: 1,
        top: "50%",
        transform: "translateY(-50%)",
        bgcolor: "white",
        boxShadow: 2,
        "&:hover": { bgcolor: "white" },
      }}
    >
      <ChevronLeft />
    </IconButton>
  );

  const CustomNextArrow = ({ onClick }) => (
    <IconButton
      onClick={onClick}
      sx={{
        position: "absolute",
        right: { xs: -16, md: -32 },
        top: "50%",
        transform: "translateY(-50%)",
        bgcolor: "white",
        boxShadow: 2,
        "&:hover": { bgcolor: "white" },
      }}
    >
      <ChevronRight />
    </IconButton>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: "grey.50" }}>
      <Container>
        <Typography variant="h2" sx={{ mb: 6, textAlign: "center" }}>
          Powerful Features
        </Typography>
        <Box sx={{ mx: { xs: 4, md: 6 }, position: "relative" }}>
          <Slider {...settings}>
            {features.map((feature, index) => (
              <Box key={index} sx={{ margin: "10px" }}>
                <Card
                  sx={{
                    p: 4,
                    height: "100%",
                    minHeight: "fit-content",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    transition: "transform 0.3s ease",
                    width: { xs: "75%", md: "auto" },
                    marginX: { xs: 0, md: 2 },
                  }}
                >
                  <IconButton
                    sx={{
                      bgcolor: "secondary.main",
                      color: "white",
                      mb: 3,
                      "&:hover": { bgcolor: "secondary.dark" },
                    }}
                  >
                    {feature.icon}
                  </IconButton>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </Box>
            ))}
          </Slider>
        </Box>
      </Container>
    </Box>
  );
}
