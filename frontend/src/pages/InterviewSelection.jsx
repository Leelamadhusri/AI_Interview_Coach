import { useState } from "react";
import {
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Dialog,
  TextField,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import PersonIcon from "@mui/icons-material/Person";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

function InterviewSelection() {
  const [openDialog, setOpenDialog] = useState(false);
  const [interviewType, setInterviewType] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const navigate = useNavigate();

  const handleStartInterview = (type) => {
    setInterviewType(type);
    setOpenDialog(true);
  };

  const handleProceed = () => {
    if (!role.trim() || !experience.trim()) {
      alert("Please fill in all fields");
      return;
    }

    // Navigate to the appropriate interview page with params
    if (interviewType === "behavioral") {
      navigate("/interview/behavioral", {
        state: { role, experience },
      });
    } else if (interviewType === "coding") {
      navigate("/interview/coding", {
        state: { role, experience },
      });
    }

    setOpenDialog(false);
    setRole("");
    setExperience("");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
              Choose Your Interview Type
            </Typography>
            <Typography sx={{ color: "#666", fontSize: "1.1rem" }}>
              Select the type of interview you want to practice
            </Typography>
          </Box>

          <Grid container spacing={4} sx={{ maxWidth: 900, mx: "auto" }}>
            {/* Behavioral Interview Card */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease, boxShadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                  },
                }}
              >
                <CardContent sx={{ flex: 1 }}>
                  <Box sx={{ textAlign: "center", mb: 2 }}>
                    <PersonIcon
                      sx={{ fontSize: 60, color: "#1976d2", mb: 2 }}
                    />
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                    Behavioral Interview
                  </Typography>
                  <Typography sx={{ color: "#666", mb: 2 }}>
                    Practice introduction, HR, and behavioral questions. Perfect for
                    improving communication and soft skills.
                  </Typography>
                  <Box sx={{ my: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                      Topics:
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      • Introduction & Background
                      <br />
                      • HR & Behavioral Questions
                      <br />
                      • Communication Skills
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={() => handleStartInterview("behavioral")}
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: "600",
                      backgroundColor: "#1976d2",
                    }}
                  >
                    Start Interview
                  </Button>
                </CardActions>
              </Card>
            </Grid>

            {/* Coding Interview Card */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease, boxShadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                  },
                }}
              >
                <CardContent sx={{ flex: 1 }}>
                  <Box sx={{ textAlign: "center", mb: 2 }}>
                    <CodeIcon
                      sx={{ fontSize: 60, color: "#4caf50", mb: 2 }}
                    />
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                    Coding Interview
                  </Typography>
                  <Typography sx={{ color: "#666", mb: 2 }}>
                    Solve DSA problems with a code editor, get real-time feedback, and
                    improve your problem-solving skills.
                  </Typography>
                  <Box sx={{ my: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "600", mb: 1 }}>
                      Topics:
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      • Data Structures & Algorithms
                      <br />
                      • Code Execution & Testing
                      <br />
                      • Performance Analysis
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={() => handleStartInterview("coding")}
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: "600",
                      backgroundColor: "#4caf50",
                    }}
                  >
                    Start Interview
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          </Grid>

          {/* Dialog for Interview Details */}
          <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
            <Box sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 3 }}>
                Interview Details
              </Typography>

              <TextField
                fullWidth
                label="Job Role"
                placeholder="e.g., Frontend Developer, Data Scientist"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                label="Years of Experience"
                placeholder="e.g., 2, 5, 10"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                sx={{ mb: 3 }}
              />

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => {
                    setOpenDialog(false);
                    setRole("");
                    setExperience("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleProceed}
                  sx={{
                    backgroundColor: interviewType === "behavioral" ? "#1976d2" : "#4caf50",
                  }}
                >
                  Proceed
                </Button>
              </Box>
            </Box>
          </Dialog>
        </Container>
      </Box>
    </Box>
  );
}

export default InterviewSelection;
