import { Paper, Typography, Box } from "@mui/material";
import HelpIcon from "@mui/icons-material/Help";

function QuestionCard({ question, difficulty = "Medium" }) {
  const difficultyColor = {
    Easy: "#4caf50",
    Medium: "#ff9800",
    Hard: "#f44336",
  };

  return (
    <Paper
      sx={{
        padding: 3,
        mb: 3,
        backgroundColor: "#f5f5f5",
        border: "1px solid #e0e0e0",
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <HelpIcon sx={{ color: "#1976d2" }} />
        <Typography variant="caption" sx={{ color: "#666", textTransform: "uppercase" }}>
          Interview Question
        </Typography>
      </Box>
      <Typography
        variant="h5"
        sx={{
          fontWeight: "600",
          mb: 2,
          lineHeight: 1.6,
        }}
      >
        {question}
      </Typography>
      <Typography
        variant="caption"
        sx={{
          color: difficultyColor[difficulty],
          fontWeight: "600",
          textTransform: "uppercase",
        }}
      >
        Difficulty: {difficulty}
      </Typography>
    </Paper>
  );
}

export default QuestionCard;