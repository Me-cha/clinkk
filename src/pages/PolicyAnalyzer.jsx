import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import { Upload, FileText, CheckCircle } from "lucide-react";

export default function PolicyAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = ["Upload Policy", "Analysis in Progress", "View Results"];

  const handleFileUpload = (event) => {
    const uploadedFile = event.target.files[0];
    setFile(uploadedFile);
    setActiveStep(1);
    setLoading(true);
    // Simulate analysis
    setTimeout(() => {
      setAnalysis({
        coverage: "Comprehensive health coverage with $1M limit",
        keyPoints: [
          "Covers pre-existing conditions",
          "90-day waiting period",
          "Includes dental",
        ],
        recommendations: "Consider adding mental health coverage",
        riskScore: 85,
        coverageGaps: [
          "Mental health coverage limited",
          "Out-of-network specialists not covered",
        ],
      });
      setLoading(false);
      setActiveStep(2);
    }, 2000);
  };

  return (
    <Box sx={{ pt: 8, minHeight: "100vh", bgcolor: "grey.50" }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ mb: 4, textAlign: "center" }}>
          Policy Analyzer
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Paper
          sx={{
            p: 4,
            mb: 4,
            textAlign: "center",
            border: "2px dashed",
            borderColor: "grey.300",
            bgcolor: "grey.50",
          }}
        >
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
            id="policy-upload"
            onChange={handleFileUpload}
          />
          <label htmlFor="policy-upload">
            <Button
              variant="contained"
              component="span"
              startIcon={<Upload />}
              sx={{ mb: 2 }}
            >
              Upload Policy Document
            </Button>
          </label>
          <Typography variant="body2" color="text.secondary">
            Supported formats: PDF, DOC, DOCX
          </Typography>
          {file && (
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <FileText size={16} />
              <Typography variant="body2" color="primary">
                {file.name}
              </Typography>
            </Box>
          )}
        </Paper>

        {loading && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <CircularProgress size={60} />
            <Typography variant="h6" sx={{ mt: 2 }}>
              Analyzing your policy...
            </Typography>
            <Typography color="text.secondary">
              This may take a few moments
            </Typography>
          </Box>
        )}

        {analysis && (
          <Paper sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
              <CheckCircle color="green" />
              <Typography variant="h5" sx={{ ml: 1 }}>
                Analysis Complete
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
                Coverage Overview
              </Typography>
              <Typography
                paragraph
                sx={{ bgcolor: "grey.50", p: 2, borderRadius: 1 }}
              >
                {analysis.coverage}
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
                Key Points
              </Typography>
              <Box sx={{ bgcolor: "grey.50", p: 2, borderRadius: 1 }}>
                {analysis.keyPoints.map((point, index) => (
                  <Box
                    key={index}
                    sx={{ display: "flex", alignItems: "center", mb: 1 }}
                  >
                    <CheckCircle
                      size={16}
                      color="green"
                      style={{ marginRight: 8 }}
                    />
                    <Typography>{point}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
                Coverage Gaps
              </Typography>
              <Box sx={{ bgcolor: "grey.50", p: 2, borderRadius: 1 }}>
                {analysis.coverageGaps.map((gap, index) => (
                  <Typography key={index} color="error" sx={{ mb: 1 }}>
                    • {gap}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
                Recommendations
              </Typography>
              <Typography sx={{ bgcolor: "grey.50", p: 2, borderRadius: 1 }}>
                {analysis.recommendations}
              </Typography>
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
