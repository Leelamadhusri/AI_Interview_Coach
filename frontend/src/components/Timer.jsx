import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

function Timer({ duration = 30 * 60, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp?.();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft < 60;

  return (
    <Box sx={{ textAlign: "center" }}>
      <Typography variant="caption" sx={{ display: "block", color: "#666" }}>
        Time Remaining
      </Typography>
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          color: isWarning ? "#d32f2f" : "#1976d2",
          transition: "color 0.3s ease",
          fontFamily: "'Courier New', monospace",
        }}
      >
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </Typography>
    </Box>
  );
}

export default Timer;