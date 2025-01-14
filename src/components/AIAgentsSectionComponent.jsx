import { useEffect, useRef, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Paper,
  Chip,
  Card,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Send, Bot, FileText, ArrowRight } from "lucide-react";
import Markdown from "markdown-to-jsx";
import axios from "axios";
import { Summary } from "./summary";

export default function AIAgentsSection() {
  const [query, setQuery] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleQuerySubmit = async (questionText) => {
    const chat_id = sessionStorage.getItem("userId");
    const userQuery = questionText || query;
    if (!userQuery.trim()) return;

    setChatHistory((prev) => [...prev, { type: "user", content: userQuery }]);
    setLoading(true);

    try {
      const response = await axios.post(
        "https://sarthi-zag1.onrender.com/v1/clinkk-chatbot",
        {
          userText: userQuery,
          chat_id: chat_id || null,
        }
      );
      if (!chat_id) {
        sessionStorage.setItem("userId", response.data.chat_id);
      }

      setChatHistory((prev) => [
        ...prev,
        {
          type: "bot",
          content:
            <Markdown>{response.data.response}</Markdown> ||
            "I apologize, but I could not find specific information about that.",
        },
      ]);
    } catch (error) {
      console.error("Error fetching response:", error);
      setChatHistory((prev) => [
        ...prev,
        {
          type: "bot",
          content:
            "I apologize, but I encountered an error while processing your request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setQuery("");
    }
  };

  return (
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: "grey.50" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Summary Section */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 3,
                height: "100%",
                overflow: "auto",
                boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
                borderRadius: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 3,
                  pb: 2,
                  borderBottom: "1px solid",
                  borderColor: "grey.200",
                }}
              >
                <FileText size={24} color="#E5007D" />
                <Typography variant="h5" sx={{ ml: 1, fontWeight: 600 }}>
                  {Summary.title}
                </Typography>
              </Box>

              {/* Key Features */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                {Summary.keyFeatures.map((feature, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Paper
                      sx={{
                        p: 2,
                        height: "100%",
                        bgcolor: "grey.50",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "grey.200",
                      }}
                    >
                      <Typography
                        variant="subtitle2"
                        color="secondary.main"
                        sx={{ mb: 1, fontWeight: 600 }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography variant="body2">{feature.value}</Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              {/* Main Points */}
              <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: 600, color: "secondary.main" }}
              >
                Key Highlights
              </Typography>
              <Box sx={{ mb: 4 }}>
                {Summary.mainPoints.map((point, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      mb: 2,
                      "&:last-child": { mb: 0 },
                    }}
                  >
                    <ArrowRight
                      size={16}
                      color="#E5007D"
                      style={{ marginTop: 4 }}
                    />
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {point}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Detailed Summary */}
              <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: 600, color: "secondary.main" }}
              >
                Detailed Overview
              </Typography>
              <Box
                sx={{
                  bgcolor: "grey.50",
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "grey.200",
                  "& ul": { pl: 2, mb: 2 },
                  "& li": { mb: 1 },
                  "& p": { mb: 2 },
                  "& strong": { color: "secondary.main", fontWeight: 600 },
                }}
              >
                <Markdown>{Summary.detailedSummary}</Markdown>
              </Box>
            </Card>
          </Grid>

          {/* Query Bot Section */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
                borderRadius: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 3,
                  pb: 2,
                  borderBottom: "1px solid",
                  borderColor: "grey.200",
                }}
              >
                <Bot size={24} color="#E5007D" />
                <Typography variant="h5" sx={{ ml: 1, fontWeight: 600 }}>
                  Ask Me Anything
                </Typography>
              </Box>

              {/* Chat History */}
              <Box
                ref={chatContainerRef}
                sx={{
                  flexGrow: 1,
                  mb: 3,
                  maxHeight: 400,
                  overflow: "auto",
                  px: 2,
                  "&::-webkit-scrollbar": { display: "none" },
                  "-ms-overflow-style": "none", // For Internet Explorer
                  "scrollbar-width": "none", // For Firefox
                }}
                onWheel={(e) => {
                  e.stopPropagation(); // Prevents page scroll
                  if (chatContainerRef.current) {
                    chatContainerRef.current.scrollTop += e.deltaY;
                  }
                }}
              >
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
                    <Paper
                      sx={{
                        p: 2,
                        maxWidth: "80%",
                        bgcolor:
                          message.type === "user"
                            ? "secondary.main"
                            : "grey.50",
                        color:
                          message.type === "user" ? "white" : "text.primary",
                        borderRadius: 2,
                        boxShadow: message.type === "user" ? 4 : 1,
                      }}
                    >
                      <Typography variant="body2">{message.content}</Typography>
                    </Paper>
                  </Box>
                ))}
              </Box>

              {/* Query Input */}
              <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                <TextField
                  fullWidth
                  placeholder="Ask a question about the policy..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && !loading && handleQuerySubmit()
                  }
                  disabled={loading}
                  size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
                <IconButton
                  onClick={() => handleQuerySubmit()}
                  disabled={loading}
                  sx={{
                    bgcolor: "secondary.main",
                    color: "white",
                    "&:hover": {
                      bgcolor: "secondary.dark",
                      transform: "scale(1.05)",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "grey.300",
                      color: "grey.500",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  {loading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <Send size={20} />
                  )}
                </IconButton>
              </Box>

              {/* Common Questions */}
              <Box>
                <Typography
                  variant="h6"
                  sx={{ mb: 2, fontWeight: 600, color: "secondary.main" }}
                >
                  Common Questions
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {Summary.commonQuestions.map((question, index) => (
                    <Chip
                      key={index}
                      label={question}
                      onClick={() => !loading && handleQuerySubmit(question)}
                      disabled={loading}
                      sx={{
                        bgcolor: "grey.50",
                        border: "1px solid",
                        borderColor: "grey.200",
                        borderRadius: 2,
                        "&:hover": {
                          bgcolor: "grey.100",
                          borderColor: "secondary.main",
                        },
                        "&.Mui-disabled": {
                          opacity: 0.6,
                          bgcolor: "grey.100",
                        },
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
