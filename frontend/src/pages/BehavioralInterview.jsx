import { useState } from "react";
import {
  Container,
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  Grid,
  Alert,
  CircularProgress,
} from "@mui/material";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { useLocation, useNavigate } from "react-router-dom";
import Timer from "../components/Timer";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import FeedbackCard from "../components/FeedbackCard";
import VoiceRecorder from "../components/VoiceRecorder";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function BehavioralInterview() {
  const location = useLocation();
  const navigate = useNavigate();
  const { role = "", experience = "" } = location.state || {};

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [allScores, setAllScores] = useState([]);

  const { transcript, resetTranscript } = useSpeechRecognition();

  const generateQuestions = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          experience,
          type: "behavioral",
        }),
      });

      if (!response.ok) throw new Error("Failed to generate questions");

      const data = await response.json();
      setQuestions(data.questions || []);
      setInterviewStarted(true);
      setCurrentQuestion(0);
      resetTranscript();
      setAllScores([]);
    } catch (err) {
      setError(err.message || "Error generating questions");
    } finally {
      setIsLoading(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!transcript.trim()) {
      setError("Please provide an answer before submitting");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/evaluate-answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: questions[currentQuestion],
          answer: transcript,
          type: "behavioral",
        }),
      });

      if (!response.ok) throw new Error("Failed to evaluate answer");

      const data = await response.json();
      setFeedback(data.feedback);
      const scoreValue = data.score || 7;
      setScore(scoreValue);
      setAllScores([...allScores, scoreValue]);
    } catch (err) {
      setError(err.message || "Error evaluating answer");
    } finally {
      setIsLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setFeedback("");
      setScore(null);
      resetTranscript();
    }
  };

  const completeInterview = () => {
    const avgScore = (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(1);
    navigate("/report", {
      state: {
        type: "behavioral",
        scores: allScores,
        averageScore: avgScore,
        role,
        experience,
      },
    });
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {!interviewStarted ? (
            <Paper sx={{ p: 4, textAlign: "center", maxWidth: 600, mx: "auto" }}>
              <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold" }}>
                Behavioral Interview
              </Typography>
              <Typography sx={{ color: "#666", mb: 4 }}>
                Role: <strong>{role}</strong> | Experience: <strong>{experience} years</strong>
              </Typography>

              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

              <Typography sx={{ color: "#666", mb: 4 }}>
                Practice introduction, HR, and behavioral questions. Answer naturally and
                clearly. You'll receive AI feedback after each answer.
              </Typography>

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={generateQuestions}
                disabled={isLoading}
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: "600",
                }}
              >
                {isLoading ? <CircularProgress size={24} /> : "Start Behavioral Interview"}
              </Button>
            </Paper>
          ) : (
            <Box>
              <Grid container spacing={3}>
                {/* Left Panel - Timer & Progress */}
                <Grid item xs={12} md={3}>
                  <Paper sx={{ p: 2, textAlign: "center" }}>
                    <Timer duration={5 * 60} />
                  </Paper>
                  <Paper sx={{ p: 2, mt: 2 }}>
                    <ProgressBar
                      currentQuestion={currentQuestion + 1}
                      totalQuestions={questions.length}
                    />
                  </Paper>
                </Grid>

                {/* Right Panel - Question & Recording */}
                <Grid item xs={12} md={9}>
                  {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                  <QuestionCard
                    question={questions[currentQuestion]}
                    difficulty={currentQuestion < 2 ? "Easy" : currentQuestion < 4 ? "Medium" : "Hard"}
                  />

                  <Box sx={{ backgroundColor: "#fff", p: 3, borderRadius: 2, mb: 2 }}>
                    <VoiceRecorder
                      isRecording={isRecording}
                      onStart={() => {
                        SpeechRecognition.startListening({ continuous: true });
                        setIsRecording(true);
                      }}
                      onStop={() => {
                        SpeechRecognition.stopListening();
                        setIsRecording(false);
                      }}
                      transcript={transcript}
                    />
                  </Box>

                  <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={evaluateAnswer}
                      disabled={isLoading || !transcript.trim()}
                      sx={{
                        py: 1.5,
                        fontSize: "1rem",
                        fontWeight: "600",
                      }}
                    >
                      {isLoading ? <CircularProgress size={24} /> : "Submit Answer"}
                    </Button>
                  </Box>

                  {feedback && (
                    <>
                      <FeedbackCard feedback={feedback} score={score} />

                      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                        {currentQuestion < questions.length - 1 ? (
                          <Button
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            fullWidth
                            onClick={nextQuestion}
                            sx={{
                              py: 1.5,
                              fontSize: "1rem",
                              fontWeight: "600",
                            }}
                          >
                            Next Question
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            fullWidth
                            onClick={completeInterview}
                            sx={{
                              py: 1.5,
                              fontSize: "1rem",
                              fontWeight: "600",
                            }}
                          >
                            View Report
                          </Button>
                        )}
                      </Box>
                    </>
                  )}
                </Grid>
              </Grid>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}

export default BehavioralInterview;
