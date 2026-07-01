import { Box, LinearProgress, Typography } from "@mui/material";

function ProgressBar({ currentQuestion = 0, totalQuestions = 10 }) {
  const progress = totalQuestions > 0 ? (currentQuestion / totalQuestions) * 100 : 0;

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: "600" }}>
          Question Progress
        </Typography>
        <Typography variant="caption" sx={{ color: "#666" }}>
          {currentQuestion}/{totalQuestions}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 8,
          borderRadius: 1,
          backgroundColor: "#e0e0e0",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#1976d2",
            borderRadius: 1,
          },
        }}
      />
    </Box>
  );
}

export default ProgressBar;