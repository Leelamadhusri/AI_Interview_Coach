import { Button, Stack, Box, Typography, Paper } from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import StopIcon from "@mui/icons-material/Stop";
import { useState, useEffect } from "react";

function VoiceRecorder({ isRecording, onStart, onStop, transcript }) {
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const minutes = Math.floor(recordingTime / 60);
  const seconds = recordingTime % 60;

  return (
    <Box sx={{ my: 3 }}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant={isRecording ? "contained" : "outlined"}
          color="error"
          startIcon={<MicIcon />}
          onClick={onStart}
          disabled={isRecording}
          sx={{
            flex: 1,
            py: 1.5,
            fontSize: "1rem",
            fontWeight: "600",
          }}
        >
          {isRecording ? "Recording..." : "Start Recording"}
        </Button>

        <Button
          variant="contained"
          startIcon={<StopIcon />}
          onClick={onStop}
          disabled={!isRecording}
          sx={{
            flex: 1,
            py: 1.5,
            fontSize: "1rem",
            fontWeight: "600",
          }}
        >
          Stop Recording
        </Button>
      </Stack>

      {isRecording && (
        <Typography
          sx={{
            textAlign: "center",
            color: "#f44336",
            fontWeight: "600",
            mb: 2,
          }}
        >
          ⏱ Recording: {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </Typography>
      )}

      {transcript && (
        <Paper
          sx={{
            p: 2,
            backgroundColor: "#f5f5f5",
            maxHeight: "150px",
            overflowY: "auto",
            borderRadius: 1,
            borderLeft: "3px solid #1976d2",
          }}
        >
          <Typography variant="caption" sx={{ color: "#666", display: "block", mb: 1 }}>
            Live Transcript
          </Typography>
          <Typography sx={{ whiteSpace: "pre-wrap", color: "#333" }}>
            {transcript}
          </Typography>
        </Paper>
      )}
    </Box>
  );
}

export default VoiceRecorder;