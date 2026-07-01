import { useState } from "react";
import {
  Container,
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  Chip,
  Alert,
} from "@mui/material";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function Report() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);

  const {
    type = "behavioral",
    scores = [],
    averageScore = 0,
    role = "",
    experience = "",
  } = location.state || {};

  // Calculate statistics
  const maxScore = Math.max(...scores, 0);
  const minScore = Math.min(...scores, 10);
  const consistency = ((maxScore - minScore) / 10) * 100;

  // Prepare chart data
  const scoreData = scores.map((score, idx) => ({
    question: `Q${idx + 1}`,
    score,
  }));

  const performanceData = [
    {
      category: "Communication",
      value: type === "behavioral" ? Math.min(averageScore * 1.2, 10) : 6,
    },
    {
      category: "Problem Solving",
      value: type === "coding" ? Math.min(averageScore * 1.1, 10) : 5,
    },
    {
      category: "Technical Knowledge",
      value: averageScore * 0.9,
    },
    {
      category: "Time Management",
      value: Math.min(averageScore, 10),
    },
    {
      category: "Code Quality",
      value: type === "coding" ? averageScore : 5,
    },
  ];

  const scoreDistribution = [
    {
      name: "Below 5",
      value: scores.filter((s) => s < 5).length,
      fill: "#ef5350",
    },
    {
      name: "5-7",
      value: scores.filter((s) => s >= 5 && s < 7).length,
      fill: "#ff9800",
    },
    {
      name: "7-9",
      value: scores.filter((s) => s >= 7 && s < 9).length,
      fill: "#fdd835",
    },
    {
      name: "9-10",
      value: scores.filter((s) => s >= 9).length,
      fill: "#4caf50",
    },
  ];

  const handleDownloadPDF = () => {
    const element = document.getElementById("report-content");
    const opt = {
      margin: 10,
      filename: `${type}-interview-report.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
    };
    // In production, use html2pdf library
    alert("PDF download feature coming soon!");
  };

  const getScoreColor = (score) => {
    if (score >= 8) return "#4caf50";
    if (score >= 6) return "#ff9800";
    return "#ef5350";
  };

  const getRating = (score) => {
    if (score >= 9) return "Excellent";
    if (score >= 8) return "Very Good";
    if (score >= 7) return "Good";
    if (score >= 6) return "Average";
    if (score >= 5) return "Below Average";
    return "Needs Improvement";
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/dashboard")}
              sx={{ mb: 2 }}
            >
              Back to Dashboard
            </Button>

            <Paper sx={{ p: 4, backgroundColor: "#f5f5f5" }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                    Interview Report
                  </Typography>
                  <Typography sx={{ color: "#666", mb: 2 }}>
                    {type === "behavioral" ? "Behavioral Interview" : "Coding Interview"}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Chip label={`Role: ${role}`} variant="outlined" />
                    <Chip label={`Experience: ${experience} years`} variant="outlined" />
                  </Box>
                </Grid>
                <Grid item xs={12} md={6} sx={{ textAlign: "right" }}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: "bold",
                        color: getScoreColor(averageScore),
                        mb: 1,
                      }}
                    >
                      {averageScore.toFixed(1)}/10
                    </Typography>
                    <Typography sx={{ fontSize: "1.1rem", fontWeight: "600" }}>
                      {getRating(averageScore)}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Box>

          {/* Statistics Cards */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Average Score
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                    {averageScore.toFixed(1)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Highest Score
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                    {maxScore}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Lowest Score
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#ef5350" }}>
                    {minScore}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Questions Attempted
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#ff9800" }}>
                    {scores.length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Charts Section */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Line Chart - Score Progression */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Score Progression
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={scoreData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="question" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#1976d2"
                      strokeWidth={2}
                      dot={{ fill: "#1976d2", r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>

            {/* Bar Chart - Question Scores */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Question-wise Performance
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={scoreData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="question" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#4caf50" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>

            {/* Radar Chart - Skill Assessment */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Skill Assessment
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={performanceData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="category" />
                    <PolarRadiusAxis angle={90} domain={[0, 10]} />
                    <Radar
                      name="Skills"
                      dataKey="value"
                      stroke="#1976d2"
                      fill="#1976d2"
                      fillOpacity={0.6}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>

            {/* Pie Chart - Score Distribution */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Score Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={scoreDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {scoreDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>

          {/* Detailed Analysis */}
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
              Detailed Analysis
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                    Strengths
                  </Typography>
                  <Alert severity="success">
                    {type === "behavioral"
                      ? "Strong communication skills and clear articulation of thoughts. Good ability to provide specific examples."
                      : "Good algorithmic thinking and code organization. Decent time complexity analysis."}
                  </Alert>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                    Areas for Improvement
                  </Typography>
                  <Alert severity="warning">
                    {type === "behavioral"
                      ? "Try to be more concise in answers. Practice handling difficult behavioral scenarios."
                      : "Work on edge case handling. Optimize space complexity. Practice harder problems."}
                  </Alert>
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                Recommendations
              </Typography>
              <Typography sx={{ color: "#666", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                {type === "behavioral"
                  ? "1. Practice mock interviews with focus on STAR method\n2. Record yourself and review for verbal tics\n3. Prepare company-specific stories\n4. Practice handling difficult questions\n5. Work on confidence and body language"
                  : "1. Solve 50+ DSA problems on various topics\n2. Practice on LeetCode/HackerRank regularly\n3. Learn to optimize solutions after solving\n4. Practice coding under time pressure\n5. Focus on problems from your target companies"}
              </Typography>
            </Box>
          </Paper>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mb: 4 }}>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleDownloadPDF}
              sx={{ backgroundColor: "#1976d2" }}
            >
              Download Report (PDF)
            </Button>
            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              onClick={() => alert("Share feature coming soon!")}
            >
              Share Results
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate("/interview")}
              sx={{ backgroundColor: "#4caf50" }}
            >
              Take Another Interview
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default Report;