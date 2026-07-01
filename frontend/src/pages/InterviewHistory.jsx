import { useState } from "react";
import {
  Container,
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EyeIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";

function InterviewHistory() {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);

  // Mock data - In production, fetch from backend
  const [interviews, setInterviews] = useState([
    {
      id: 1,
      type: "behavioral",
      role: "React Developer",
      experience: "3",
      date: "2026-06-28",
      score: 7.8,
      questions: 6,
      status: "completed",
    },
    {
      id: 2,
      type: "coding",
      role: "Data Scientist",
      experience: "5",
      date: "2026-06-27",
      score: 8.2,
      questions: 3,
      status: "completed",
    },
    {
      id: 3,
      type: "behavioral",
      role: "Frontend Developer",
      experience: "2",
      date: "2026-06-25",
      score: 6.9,
      questions: 6,
      status: "completed",
    },
    {
      id: 4,
      type: "coding",
      role: "Backend Engineer",
      experience: "4",
      date: "2026-06-20",
      score: 7.5,
      questions: 3,
      status: "completed",
    },
  ]);

  const getScoreColor = (score) => {
    if (score >= 8) return "success";
    if (score >= 6) return "warning";
    return "error";
  };

  const getTypeColor = (type) => {
    return type === "behavioral" ? "primary" : "success";
  };

  const handleViewDetails = (interview) => {
    setSelectedInterview(interview);
    setOpenDialog(true);
  };

  const handleDelete = (id) => {
    setInterviews(interviews.filter((i) => i.id !== id));
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedInterview(null);
  };

  // Calculate statistics
  const totalInterviews = interviews.length;
  const avgScore =
    interviews.length > 0
      ? (
          interviews.reduce((sum, i) => sum + i.score, 0) / interviews.length
        ).toFixed(1)
      : 0;
  const bestScore =
    interviews.length > 0
      ? Math.max(...interviews.map((i) => i.score))
      : 0;
  const behavioralCount = interviews.filter((i) => i.type === "behavioral").length;
  const codingCount = interviews.filter((i) => i.type === "coding").length;

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              Interview History
            </Typography>
            <Typography sx={{ color: "#666", mb: 3 }}>
              View and manage all your past interviews
            </Typography>
          </Box>

          {/* Statistics Cards */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Total Interviews
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                    {totalInterviews}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Average Score
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#ff9800" }}>
                    {avgScore}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Best Score
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                    {bestScore}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom sx={{ fontSize: "0.85rem" }}>
                    Behavioral / Coding
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                    {behavioralCount} / {codingCount}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Interviews Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold" }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Experience</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Score</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Questions</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {interviews.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} sx={{ textAlign: "center", py: 4 }}>
                      <Typography color="textSecondary">
                        No interviews found. Start your first interview!
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  interviews.map((interview) => (
                    <TableRow key={interview.id} sx={{ "&:hover": { backgroundColor: "#f9f9f9" } }}>
                      <TableCell>
                        <Chip
                          label={interview.type === "behavioral" ? "Behavioral" : "Coding"}
                          color={getTypeColor(interview.type)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>{interview.role}</TableCell>
                      <TableCell>{interview.experience} years</TableCell>
                      <TableCell>{interview.date}</TableCell>
                      <TableCell>
                        <Chip
                          label={`${interview.score}/10`}
                          color={getScoreColor(interview.score)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{interview.questions}</TableCell>
                      <TableCell align="center">
                        <Button
                          size="small"
                          startIcon={<EyeIcon />}
                          onClick={() => handleViewDetails(interview)}
                          sx={{ mr: 1 }}
                        >
                          View
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDelete(interview.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Details Dialog */}
          <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
            <DialogTitle>Interview Details</DialogTitle>
            <DialogContent>
              {selectedInterview && (
                <Box sx={{ pt: 2 }}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Type
                    </Typography>
                    <Chip
                      label={
                        selectedInterview.type === "behavioral" ? "Behavioral" : "Coding"
                      }
                      color={getTypeColor(selectedInterview.type)}
                      size="small"
                      variant="outlined"
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Role
                    </Typography>
                    <Typography>{selectedInterview.role}</Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Experience
                    </Typography>
                    <Typography>{selectedInterview.experience} years</Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Date
                    </Typography>
                    <Typography>{selectedInterview.date}</Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Score
                    </Typography>
                    <Chip
                      label={`${selectedInterview.score}/10`}
                      color={getScoreColor(selectedInterview.score)}
                      size="small"
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
                      Questions Attempted
                    </Typography>
                    <Typography>{selectedInterview.questions}</Typography>
                  </Box>
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Close</Button>
              <Button
                variant="contained"
                onClick={() => {
                  handleCloseDialog();
                  navigate("/report", {
                    state: {
                      type: selectedInterview.type,
                      role: selectedInterview.role,
                      experience: selectedInterview.experience,
                      scores: Array(selectedInterview.questions).fill(selectedInterview.score),
                      averageScore: selectedInterview.score,
                    },
                  });
                }}
              >
                View Full Report
              </Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>
    </Box>
  );
}

export default InterviewHistory;
