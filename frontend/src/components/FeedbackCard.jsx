import { Paper, Typography, Box, Rating } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function FeedbackCard({ feedback, score = null }) {
  const rating = score ? Math.floor(score / 2) : 0;

  return (
    <Paper
      sx={{
        padding: 3,
        mt: 3,
        backgroundColor: "#f9f9f9",
        border: "1px solid #e0e0e0",
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <CheckCircleIcon sx={{ color: "#4caf50" }} />
        <Typography variant="h6" sx={{ fontWeight: "600" }}>
          AI Feedback
        </Typography>
      </Box>

      {score !== null && (
        <Box sx={{ mb: 2, pb: 2, borderBottom: "1px solid #eee" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box>
              <Typography variant="caption" sx={{ color: "#666" }}>
                Overall Score
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                {score}/10
              </Typography>
            </Box>
            <Rating value={rating} readOnly size="medium" sx={{ color: "#ffc107" }} />
          </Box>
        </Box>
      )}

      <Typography
        sx={{
          lineHeight: 1.7,
          color: "#333",
          whiteSpace: "pre-wrap",
        }}
      >
        {feedback}
      </Typography>
    </Paper>
  );
}

export default FeedbackCard;