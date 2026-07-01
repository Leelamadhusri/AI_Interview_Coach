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
  Grid,
  Card,
  CardContent,
  Avatar,
  AvatarGroup,
} from "@mui/material";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Leaderboard() {
  // Mock data - In production, fetch from backend
  const [leaderboard] = useState([
    {
      id: 1,
      rank: 1,
      name: "Rahul Kumar",
      avatar: "RK",
      score: 94,
      interviewsCompleted: 12,
      bestScore: 9.8,
      type: "mixed",
      badge: "🥇",
    },
    {
      id: 2,
      rank: 2,
      name: "Leela Sharma",
      avatar: "LS",
      score: 91,
      interviewsCompleted: 10,
      bestScore: 9.5,
      type: "behavioral",
      badge: "🥈",
    },
    {
      id: 3,
      rank: 3,
      name: "Priya Patel",
      avatar: "PP",
      score: 89,
      interviewsCompleted: 9,
      bestScore: 9.2,
      type: "coding",
      badge: "🥉",
    },
    {
      id: 4,
      rank: 4,
      name: "Amit Singh",
      avatar: "AS",
      score: 87,
      interviewsCompleted: 8,
      bestScore: 8.9,
      type: "mixed",
      badge: "4️⃣",
    },
    {
      id: 5,
      rank: 5,
      name: "Neha Gupta",
      avatar: "NG",
      score: 85,
      interviewsCompleted: 7,
      bestScore: 8.7,
      type: "behavioral",
      badge: "5️⃣",
    },
  ]);

  const getMedalColor = (rank) => {
    if (rank === 1) return "#FFD700";
    if (rank === 2) return "#C0C0C0";
    if (rank === 3) return "#CD7F32";
    return "#1976d2";
  };

  const getScoreColor = (score) => {
    if (score >= 90) return "success";
    if (score >= 80) return "warning";
    return "error";
  };

  const getTypeColor = (type) => {
    if (type === "behavioral") return "primary";
    if (type === "coding") return "success";
    return "secondary";
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              <EmojiEventsIcon sx={{ mr: 1, verticalAlign: "middle", fontSize: "2.5rem" }} />
              Leaderboard
            </Typography>
            <Typography sx={{ color: "#666", mb: 3 }}>
              Check out how you rank against other interview candidates
            </Typography>
          </Box>

          {/* Top 3 Spotlight */}
          <Paper sx={{ p: 4, mb: 4, backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
            <Grid container spacing={3} justifyContent="center">
              {leaderboard.slice(0, 3).map((user, index) => (
                <Grid item xs={12} sm={6} md={4} key={user.id}>
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: "center",
                      backgroundColor: "#fff",
                      borderRadius: "10px",
                    }}
                  >
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="h1" sx={{ fontSize: "2rem" }}>
                        {user.badge}
                      </Typography>
                    </Box>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 2,
                        backgroundColor: getMedalColor(user.rank),
                        fontSize: "2rem",
                        fontWeight: "bold",
                      }}
                    >
                      {user.avatar}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                      {user.name}
                    </Typography>
                    <Typography variant="h5" sx={{ color: getMedalColor(user.rank), fontWeight: "bold", mb: 1 }}>
                      {user.score}%
                    </Typography>
                    <Typography sx={{ color: "#666", fontSize: "0.9rem" }}>
                      {user.interviewsCompleted} interviews completed
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Full Leaderboard Table */}
          <Paper sx={{ mb: 4 }}>
            <Box sx={{ p: 3, backgroundColor: "#f5f5f5" }}>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                <TrendingUpIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                Complete Rankings
              </Typography>
            </Box>

            <TableContainer>
              <Table>
                <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>Rank</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }} align="center">
                      Average Score
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }} align="center">
                      Best Score
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }} align="center">
                      Interviews
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }} align="center">
                      Specialty
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leaderboard.map((user) => (
                    <TableRow
                      key={user.id}
                      sx={{
                        "&:hover": { backgroundColor: "#f9f9f9" },
                        backgroundColor: user.rank <= 3 ? "rgba(255, 215, 0, 0.05)" : "transparent",
                      }}
                    >
                      <TableCell sx={{ fontWeight: "bold", color: getMedalColor(user.rank) }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              backgroundColor: getMedalColor(user.rank),
                              fontSize: "0.9rem",
                              fontWeight: "bold",
                            }}
                          >
                            {user.rank}
                          </Avatar>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <Avatar sx={{ backgroundColor: "#1976d2" }}>
                            {user.avatar}
                          </Avatar>
                          <Typography sx={{ fontWeight: "500" }}>
                            {user.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={`${user.score}%`}
                          color={getScoreColor(user.score)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Typography sx={{ fontWeight: "bold", color: "#4caf50" }}>
                          {user.bestScore}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography sx={{ fontWeight: "500" }}>
                          {user.interviewsCompleted}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={
                            user.type === "behavioral"
                              ? "Behavioral"
                              : user.type === "coding"
                                ? "Coding"
                                : "Mixed"
                          }
                          color={getTypeColor(user.type)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Stats Section */}
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Total Participants
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                    {leaderboard.length}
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
                    {(
                      leaderboard.reduce((sum, u) => sum + u.score, 0) / leaderboard.length
                    ).toFixed(1)}
                    %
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
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                    {Math.max(...leaderboard.map((u) => u.score))}%
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography color="textSecondary" gutterBottom>
                    Total Interviews
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "#9c27b0" }}>
                    {leaderboard.reduce((sum, u) => sum + u.interviewsCompleted, 0)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}

export default Leaderboard;
