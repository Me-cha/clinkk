import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Slider,
} from "@mui/material";
import { Upload, FileText } from "lucide-react";

export default function Summarizer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [length, setLength] = useState(50);

  const handleFileUpload = (event) => {
    const uploadedFile = event.target.files[0];
    setFile(uploadedFile);
    generateSummary();
  };

  const generateSummary = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSummary({
        mainPoints: [
          "Annual coverage limit of $1 million",
          "Includes preventive care with no copay",
          "90-day waiting period for certain procedures",
        ],
        summary:
          "This health insurance policy provides comprehensive coverage with a focus on preventive care. It includes both in-network and out-of-network benefits, with better coverage for in-network providers. The policy has a $1 million annual limit and includes dental and vision coverage.",
        keyTerms: ["Deductible", "Copayment", "Prior Authorization"],
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <Box sx={{ pt: 8, minHeight: "100vh", bgcolor: "grey.50" }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ mb: 4, textAlign: "center" }}>
          Document Summarizer
        </Typography>

        <Paper sx={{ p: 4, mb: 4 }}>
          <Box sx={{ textAlign: "center" }}>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: "none" }}
              id="document-upload"
              onChange={handleFileUpload}
            />
            <label htmlFor="document-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={<Upload />}
                sx={{ mb: 2 }}
              >
                Upload Document
              </Button>
            </label>
            <Typography variant="body2" color="text.secondary">
              Supported formats: PDF, DOC, DOCX
            </Typography>
          </Box>

          <Box sx={{ mt: 4 }}>
            <Typography gutterBottom>Summary Length</Typography>
            <Slider
              value={length}
              onChange={(e, newValue) => setLength(newValue)}
              valueLabelDisplay="auto"
              marks={[
                { value: 25, label: "Brief" },
                { value: 50, label: "Medium" },
                { value: 75, label: "Detailed" },
              ]}
            />
          </Box>
        </Paper>

        {loading && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Generating summary...</Typography>
          </Box>
        )}

        {summary && (
          <Paper sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <FileText />
              <Typography variant="h6" sx={{ ml: 1 }}>
                Summary
              </Typography>
            </Box>

            <Typography paragraph>{summary.summary}</Typography>

            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
              Main Points
            </Typography>
            <ul>
              {summary.mainPoints.map((point, index) => (
                <li key={index}>
                  <Typography paragraph>{point}</Typography>
                </li>
              ))}
            </ul>

            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
              Key Terms
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {summary.keyTerms.map((term, index) => (
                <Paper key={index} sx={{ px: 2, py: 1, bgcolor: "grey.100" }}>
                  <Typography variant="body2">{term}</Typography>
                </Paper>
              ))}
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
