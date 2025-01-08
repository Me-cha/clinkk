import { Box } from "@mui/material";
import AIAgentsSection from "./components/AIAgentsSectionComponent";
import FeaturesSection from "./components/FeaturesSectionComponent";
import StatsSection from "./components/StatsSectionComponent";
import Navbar from "./components/NavbarComponent";
import HeroSection from "./components/HerosectionComponent";

function App() {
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
