import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  CircularProgress,
  Chip,
} from "@mui/material";
import { Upload, Send, MessageSquare, Bot } from "lucide-react";

export default function QuerySolver() {
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);

  const handleFileUpload = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = () => {
    if (!file || !query) return;

    setLoading(true);
    // Add user query to chat
    setChatHistory((prev) => [...prev, { type: "user", content: query }]);

    // Simulate API response
    setTimeout(() => {
      const response = {
        answer:
          "Based on the document, the coverage limit for dental procedures is $2,000 per year with a 20% copayment.",
        confidence: 0.92,
        relevantSection: "Section 3.4: Dental Benefits",
      };
      setResponse(response);
      setChatHistory((prev) => [
        ...prev,
        { type: "bot", content: response.answer },
      ]);
      setLoading(false);
      setQuery("");
    }, 1500);
  };

  return (
    <Box sx={{ pt: 8, minHeight: "100vh", bgcolor: "grey.50" }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ mb: 4, textAlign: "center" }}>
          Query Solver
        </Typography>

        <Paper
          sx={{
            p: 4,
            mb: 4,
            textAlign: "center",
            border: "2px dashed",
            borderColor: "grey.300",
          }}
        >
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
            id="document-upload"
            onChange={handleFileUpload}
          />
          <label htmlFor="document-upload">
            <Button
              variant="contained"
              component="span"
              startIcon={<Upload />}
              sx={{ mb: 2 }}
            >
              Upload Document
            </Button>
          </label>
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
              <MessageSquare size={16} />
              <Typography color="primary">{file.name}</Typography>
            </Box>
          )}
        </Paper>

        <Paper sx={{ p: 4 }}>
          <Box sx={{ mb: 4, maxHeight: 400, overflowY: "auto" }}>
            {chatHistory.map((message, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent:
                    message.type === "user" ? "flex-end" : "flex-start",
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    maxWidth: "80%",
                    p: 2,
                    borderRadius: 2,
                    bgcolor:
                      message.type === "user" ? "primary.main" : "grey.100",
                    color: message.type === "user" ? "white" : "text.primary",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 1,
                      gap: 1,
                    }}
                  >
                    {message.type === "bot" ? (
                      <Bot size={16} />
                    ) : (
                      <MessageSquare size={16} />
                    )}
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {message.type === "user" ? "You" : "AI Assistant"}
                    </Typography>
                  </Box>
                  <Typography>{message.content}</Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              fullWidth
              label="Ask your question"
              variant="outlined"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={!file}
            />
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={!file || !query || loading}
              sx={{ minWidth: 120 }}
            >
              {loading ? <CircularProgress size={24} /> : <Send />}
            </Button>
          </Box>

          {response && (
            <Box sx={{ mt: 4 }}>
              <Chip
                label={`Confidence: ${(response.confidence * 100).toFixed(1)}%`}
                color="primary"
                variant="outlined"
                size="small"
                sx={{ mr: 1 }}
              />
              <Chip
                label={`Source: ${response.relevantSection}`}
                color="secondary"
                variant="outlined"
                size="small"
              />
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
