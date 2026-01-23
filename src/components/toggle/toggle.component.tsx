"use client";

import { useWakeLock } from "@/hooks";
import { Box, Paper, Fade, Typography, Button } from "@mui/material";

type ToggleProps = {
  elapsedTime: number;
  isActive: boolean;
  formatTime(timeInSeconds: number): string;
  onToggle(): void;
};

export function Toggle({
  elapsedTime,
  isActive,
  formatTime,
  onToggle,
}: ToggleProps) {
  const [, { releaseWakeLock, requestWakeLock }] = useWakeLock();

  return (
    <Paper
      elevation={1}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: 240,
        mb: 3,
        py: 5,
        px: 3,
        position: "relative",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          alignItems: "center",
          display: "flex",
          justifyContent: "center",
          minHeight: 110,
          mb: 2,
        }}
      >
        {isActive ? (
          <Fade in={true}>
            <Typography
              color="error"
              fontWeight="900"
              sx={{ fontSize: "4.5rem" }}
              variant="h1"
            >
              {formatTime(elapsedTime)}
            </Typography>
          </Fade>
        ) : (
          <Fade in={true}>
            <Box>
              <Box
                sx={{
                  bgcolor: "success.main",
                  borderRadius: "50%",
                  height: 12,
                  width: 12,
                  mb: 1,
                  mx: "auto",
                }}
              />
              <Typography variant="h6" fontWeight="bold">
                READY
              </Typography>
            </Box>
          </Fade>
        )}
      </Box>
      <Button
        color={isActive ? "error" : "success"}
        fullWidth={true}
        size="large"
        sx={{
          borderRadius: 4,
          py: 2,
        }}
        variant="contained"
        onClick={() => {
          if (isActive) {
            releaseWakeLock();
          } else {
            requestWakeLock();
          }

          onToggle();
        }}
      >
        {isActive ? "STOP" : "START"}
      </Button>
    </Paper>
  );
}
