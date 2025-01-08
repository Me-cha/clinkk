import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import AIAgentsSection from "./components/AIAgentsSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import PolicyAnalyzer from "./pages/PolicyAnalyzer";
import QuerySolver from "./pages/QuerySolver";
import Summarizer from "./pages/Summarizer";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection"; // Corrected import statement

function HomePage() {
  return (
    <>
      <HeroSection />
      <AIAgentsSection />
      <FeaturesSection />
      <StatsSection />
    </>
  );
}

function App() {
  return (
    <Box>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/policy-analyzer" element={<PolicyAnalyzer />} />
        <Route path="/query-solver" element={<QuerySolver />} />
        <Route path="/summarizer" element={<Summarizer />} />
      </Routes>
    </Box>
  );
}

export default App;
