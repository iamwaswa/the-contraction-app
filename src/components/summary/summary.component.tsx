"use client";

import { Contraction } from "@/types";
import { Box, Paper, Typography } from "@mui/material";

type SummaryProps = {
  contractions: Contraction[];
  formatTime(timeInSeconds: number): string;
};

export function Summary({ contractions, formatTime }: SummaryProps) {
  function getAverageDuration() {
    return contractions.length
      ? Math.round(
          contractions.reduce(
            (totalDuration, { duration }) => totalDuration + duration,
            0,
          ) / contractions.length,
        )
      : 0;
  }

  function getAverageFrequency() {
    let averageFrequency = "N/A";
    if (contractions.length > 1) {
      const frequencies = contractions
        .slice(1)
        .map(
          (contraction, index) =>
            (new Date(contraction.start).getTime() -
              new Date(contractions[index].start).getTime()) /
            1000,
        );

      averageFrequency = formatTime(
        Math.round(
          frequencies.reduce(
            (totalFrequency, frequency) => totalFrequency + frequency,
            0,
          ) / frequencies.length,
        ),
      );
    }
    return averageFrequency;
  }

  function getContractionsInThePastHour() {
    return contractions.filter(
      (contraction) =>
        new Date(contraction.start).getTime() > Date.now() - 3600000,
    ).length;
  }

  return (
    <Paper
      elevation={1}
      sx={{
        alignItems: "baseline",
        border: "1px solid",
        borderColor: "divider",
        display: "flex",
        justifyContent: "space-around",
        mb: 2,
        p: 2,
      }}
    >
      <Box textAlign="center">
        <Box>
          <Typography variant="caption" color="text.secondary">
            Average
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Duration
          </Typography>
        </Box>
        <Typography variant="body1" fontWeight="bold" color="primary">
          {formatTime(getAverageDuration())}
        </Typography>
      </Box>
      <Box textAlign="center">
        <Box>
          <Typography variant="caption" color="text.secondary">
            Average
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Frequency
          </Typography>
        </Box>
        <Typography variant="body1" fontWeight="bold" color="primary">
          {getAverageFrequency()}
        </Typography>
      </Box>
      <Box textAlign="center">
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Contractions
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Per Hour
            </Typography>
          </Box>
        </Box>
        <Typography variant="body1" fontWeight="bold" color="primary">
          {getContractionsInThePastHour()}
        </Typography>
      </Box>
    </Paper>
  );
}
