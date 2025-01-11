import { Box } from "@mui/material";
import AIAgentsSection from "./components/AIAgentsSectionComponent";
import FeaturesSection from "./components/FeaturesSectionComponent";
import StatsSection from "./components/StatsSectionComponent";
import Navbar from "./components/NavbarComponent";
import HeroSection from "./components/HerosectionComponent";
import { useEffect } from "react";
import axios from "axios";

function App() {
  useEffect(() => {
    if (!sessionStorage.getItem("userId")) {
      axios
        .post("https://sarthi-zag1.onrender.com/v1/init-chat")
        .then((res) => {
          if (res.data.error) {
            console.log(res.data.error);
          }
          sessionStorage.setItem("userId", res.data.chat_id);
        });
    }
  }, []);

  return (
    <Box>
      <Navbar />
      <HeroSection />
      <AIAgentsSection />
      <FeaturesSection />
      <StatsSection />
    </Box>
  );
}

export default App;
