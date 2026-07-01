import { useState, useRef } from "react";
import {
  Container,
  Box,
  Button,
  Paper,
  Typography,
  Grid,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Tabs,
  Tab,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import Editor from "@monaco-editor/react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { DSA_QUESTIONS, questionsByDifficulty, TOPICS } from "../data/dsaQuestions";

function CodingInterview() {
  const location = useLocation();
  const navigate = useNavigate();
  const { role = "", experience = "" } = location.state || {};

  const [selectedDifficulty, setSelectedDifficulty] = useState("Easy");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [output, setOutput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [allScores, setAllScores] = useState([]);
  const [testCasesPassed, setTestCasesPassed] = useState(0);
  const [totalTestCases, setTotalTestCases] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [completedProblems, setCompletedProblems] = useState(new Set());

  const editorRef = useRef(null);

  // Filter questions based on difficulty and topic
  const getFilteredQuestions = () => {
    let filtered = DSA_QUESTIONS;
    if (selectedDifficulty !== "All") {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty);
    }
    if (selectedTopic !== "All") {
      filtered = filtered.filter((q) => q.topic === selectedTopic);
    }
    return filtered;
  };

  const filteredQuestions = getFilteredQuestions();
  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const startInterview = () => {
    setInterviewStarted(true);
    setCurrentQuestionIndex(0);
    setAllScores([]);
    setCode("");
    setOutput("");
    setFeedback("");
    setScore(null);
    setCompletedProblems(new Set());
  };

  const loadTemplate = () => {
    if (currentQuestion && currentQuestion.templates[language]) {
      setCode(currentQuestion.templates[language]);
      setShowTemplateDialog(false);
    }
  };

  const submitCode = async () => {
    if (!code.trim()) {
      setError("Please write some code before submitting");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/evaluate-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQuestion.title,
          code,
          language,
        }),
      });

      if (!response.ok) throw new Error("Failed to evaluate code");

      const data = await response.json();
      setOutput(data.output || "Code executed successfully!");
      setFeedback(data.feedback || "Great job! Your solution looks good.");
      const scoreValue = data.score || 7;
      setScore(scoreValue);
      setTestCasesPassed(data.testCasesPassed || 4);
      setTotalTestCases(data.totalTestCases || 5);
      setAllScores([...allScores, scoreValue]);
      setCompletedProblems(new Set([...completedProblems, currentQuestion.id]));
    } catch (err) {
      setError(err.message || "Error evaluating code");
      setScore(5);
      setFeedback("Error during evaluation. Please check your code syntax.");
      setTestCasesPassed(0);
      setTotalTestCases(5);
      setAllScores([...allScores, 5]);
      setCompletedProblems(new Set([...completedProblems, currentQuestion.id]));
    } finally {
      setIsLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCode("");
      setOutput("");
      setFeedback("");
      setScore(null);
      setTestCasesPassed(0);
      setTotalTestCases(0);
      setActiveTab(0);
    }
  };

  const completeInterview = () => {
    const avgScore = (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(1);
    navigate("/report", {
      state: {
        type: "coding",
        scores: allScores,
        averageScore: avgScore,
        role,
        experience,
      },
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    alert("Code copied to clipboard!");
  };

  const handleEditorChange = (value) => {
    setCode(value);
  };

  if (!interviewStarted) {
    return (
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box sx={{ flex: 1 }}>
          <Navbar />
          <Container maxWidth="lg" sx={{ py: 4 }}>
            <Paper sx={{ p: 4, mb: 4 }}>
              <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold" }}>
                Coding Interview Challenge
              </Typography>
              <Typography sx={{ color: "#666", mb: 4 }}>
                Role: <strong>{role}</strong> | Experience: <strong>{experience} years</strong>
              </Typography>

              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

              <Typography sx={{ color: "#666", mb: 4 }}>
                Solve data structure and algorithm problems with a professional code editor.
              </Typography>

              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Difficulty</InputLabel>
                    <Select
                      value={selectedDifficulty}
                      label="Difficulty"
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                    >
                      <MenuItem value="All">All Levels</MenuItem>
                      <MenuItem value="Easy">Easy</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="Hard">Hard</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Topic</InputLabel>
                    <Select
                      value={selectedTopic}
                      label="Topic"
                      onChange={(e) => setSelectedTopic(e.target.value)}
                    >
                      <MenuItem value="All">All Topics</MenuItem>
                      {TOPICS.map((topic) => (
                        <MenuItem key={topic} value={topic}>
                          {topic}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <Typography variant="body2" sx={{ color: "#666", mt: 1 }}>
                    Available: <strong>{filteredQuestions.length} problems</strong>
                  </Typography>
                </Grid>
              </Grid>

              {/* Problem List */}
              <Paper sx={{ p: 3, mb: 4, maxHeight: 400, overflowY: "auto" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Available Problems
                </Typography>
                <Grid container spacing={1}>
                  {filteredQuestions.map((question, index) => (
                    <Grid item xs={12} key={question.id}>
                      <Card sx={{ p: 2, backgroundColor: "#f5f5f5", "&:hover": { backgroundColor: "#e8e8e8" } }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                          <Box>
                            <Typography sx={{ fontWeight: "600" }}>
                              {index + 1}. {question.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "#666" }}>
                              {question.topic}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <Chip
                              label={question.difficulty}
                              size="small"
                              color={
                                question.difficulty === "Easy"
                                  ? "success"
                                  : question.difficulty === "Medium"
                                    ? "warning"
                                    : "error"
                              }
                              variant="outlined"
                            />
                            {completedProblems.has(question.id) && (
                              <Chip label="✓ Done" size="small" color="success" />
                            )}
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={startInterview}
                disabled={isLoading || filteredQuestions.length === 0}
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: "600",
                  backgroundColor: "#4caf50",
                }}
              >
                {isLoading ? <CircularProgress size={24} /> : "Start Coding Interview"}
              </Button>
            </Paper>
          </Container>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth={false} disableGutters sx={{ py: 2, px: 2, height: "calc(100vh - 64px)", }}>
          {currentQuestion && (
            <Grid container spacing={2} sx={{ height: "100%",alignItems: "stretch" }}>
              {/* Left - Problem */}
              <Grid item xs={12} md={4} sx={{ height:"100%", overflowY: "auto" }}>
                <Paper sx={{ p: 3, backgroundColor: "#f5f5f5" }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {currentQuestion.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#666" }}>
                        Q{currentQuestionIndex + 1}/{filteredQuestions.length}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1, flexDirection: "column" }}>
                      <Chip
                        label={currentQuestion.difficulty}
                        color={
                          currentQuestion.difficulty === "Easy"
                            ? "success"
                            : currentQuestion.difficulty === "Medium"
                              ? "warning"
                              : "error"
                        }
                        size="small"
                      />
                      <Chip label={currentQuestion.topic} size="small" variant="outlined" />
                    </Box>
                  </Box>

                  <Box sx={{ mb: 3, p: 2, backgroundColor: "#fff", borderRadius: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                      Description
                    </Typography>
                    <Typography sx={{ lineHeight: 1.7, mb: 2, fontSize: "0.9rem" }}>
                      {currentQuestion.description}
                    </Typography>

                    <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1, mt: 2 }}>
                      Examples
                    </Typography>
                    {currentQuestion.examples.map((example, idx) => (
                      <Box key={idx} sx={{ mb: 1.5, fontSize: "0.85rem" }}>
                        <Typography sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
                          Input: {example.input}
                        </Typography>
                        <Typography sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
                          Output: {example.output}
                        </Typography>
                        <Typography sx={{ color: "#666", fontSize: "0.8rem" }}>
                          {example.explanation}
                        </Typography>
                      </Box>
                    ))}

                    <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1, mt: 2 }}>
                      Constraints
                    </Typography>
                    {currentQuestion.constraints.map((constraint, idx) => (
                      <Typography key={idx} sx={{ fontSize: "0.85rem", color: "#666" }}>
                        • {constraint}
                      </Typography>
                    ))}
                  </Box>

                  {score !== null && (
                    <>
                      <Card sx={{ mb: 2 }}>
                        <CardContent>
                          <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                            Test Cases: {testCasesPassed}/{totalTestCases}
                          </Typography>
                          <Box sx={{ height: 8, backgroundColor: "#e0e0e0", borderRadius: 1, overflow: "hidden" }}>
                            <Box
                              sx={{
                                height: "100%",
                                backgroundColor: "#4caf50",
                                width: `${(testCasesPassed / totalTestCases) * 100}%`,
                                transition: "width 0.3s ease",
                              }}
                            />
                          </Box>
                        </CardContent>
                      </Card>
                      <Card sx={{ backgroundColor: "#f0f7ff" }}>
                        <CardContent sx={{ textAlign: "center" }}>
                          <Typography variant="caption" sx={{ color: "#666" }}>
                            Score
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                            {score}/10
                          </Typography>
                        </CardContent>
                      </Card>
                    </>
                  )}
                </Paper>
              </Grid>

              {/* Right - Editor */}
              <Grid item xs={12} md={8} sx={{ display: "flex", flexDirection: "column",height: "100%" }}>
                <Paper sx={{flex: 1,display: "flex",flexDirection: "column",minHeight: 0,overflow:"hidden",mb: 2,  }}>
                  <Box
                    sx={{
                      p: 2,
                      borderBottom: "1px solid #e0e0e0",
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      disabled={score !== null}
                      style={{
                        padding: "8px 12px",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        fontSize: "14px",
                      }}
                    >
                      <option value="python">Python</option>
                      <option value="javascript">JavaScript</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                    </select>

                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ContentCopyIcon />}
                        onClick={copyToClipboard}
                      >
                        Copy
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setShowTemplateDialog(true)}
                      >
                        Template
                      </Button>
                    </Box>
                  </Box>
                <Box sx={{ flex: 1,minHeight: 0, }}>
                  <Editor
                    height="100%"
                    language={language}
                    value={code}
                    defaultValue="// start coding here.."
                    onChange={handleEditorChange}
                    theme="vs-light"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 15,
                      lineNumbers: "on",
                      automaticLayout: true,
                      scrollBeyondLastLine: false,
                      wordWrap: "on",
                    }}
                  />
                </Box>
                </Paper>

                {/* Output Tabs */}
                <Paper>
                  {output || feedback ? (
                    <>
                      <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
                        {output && <Tab label="Output" />}
                        {feedback && <Tab label="Feedback" />}
                      </Tabs>
                      <Box sx={{ p: 2, maxHeight: "200px", overflowY: "auto" }}>
                        {activeTab === 0 && output && (
                          <Typography sx={{ fontFamily: "monospace", whiteSpace: "pre-wrap", fontSize: "0.9rem" }}>
                            {output}
                          </Typography>
                        )}
                        {activeTab === 1 && feedback && (
                          <Typography sx={{ whiteSpace: "pre-wrap", lineHeight: 1.6, fontSize: "0.9rem" }}>
                            {feedback}
                          </Typography>
                        )}
                      </Box>
                    </>
                  ) : (
                    <Box sx={{ p: 2, color: "#999", textAlign: "center" }}>
                      Write code and submit to see output
                    </Box>
                  )}
                </Paper>

                {/* Buttons */}
                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<PlayArrowIcon />}
                    onClick={submitCode}
                    disabled={isLoading || score !== null}
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: "600",
                      backgroundColor: "#4caf50",
                    }}
                  >
                    {isLoading ? <CircularProgress size={24} /> : "Submit"}
                  </Button>

                  {score !== null && (
                    <Button
                      variant="contained"
                      endIcon={<CheckCircleIcon />}
                      onClick={
                        currentQuestionIndex < filteredQuestions.length - 1
                          ? nextQuestion
                          : completeInterview
                      }
                      fullWidth
                      sx={{
                        py: 1.5,
                        fontSize: "1rem",
                        fontWeight: "600",
                        backgroundColor: "#1976d2",
                      }}
                    >
                      {currentQuestionIndex < filteredQuestions.length - 1 ? "Next" : "Report"}
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
          )}
        </Container>

        {/* Template Dialog */}
        <Dialog open={showTemplateDialog} onClose={() => setShowTemplateDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Load Starter Code</DialogTitle>
          <DialogContent>
            <Typography sx={{ mb: 2 }}>
              Starter template for {language.charAt(0).toUpperCase() + language.slice(1)}:
            </Typography>
            <Paper sx={{ p: 2, backgroundColor: "#f5f5f5", maxHeight: 300, overflowY: "auto" }}>
              <Typography sx={{ fontFamily: "monospace", fontSize: "0.85rem", whiteSpace: "pre-wrap", lineHeight: 1.5 }}>
                {currentQuestion?.templates[language]}
              </Typography>
            </Paper>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowTemplateDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={loadTemplate}>
              Load
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}

export default CodingInterview;
