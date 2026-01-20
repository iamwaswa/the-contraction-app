"use client";

import { type Contraction, intensityRange } from "@/types";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Grid,
  Button,
} from "@mui/material";

type IntensityModalProps = {
  open: boolean;
  onSelect: (intensity: Contraction["intensity"]) => void;
};

export function IntensityModal({ open, onSelect }: IntensityModalProps) {
  return (
    <Dialog
      open={open}
      slotProps={{
        paper: {
          style: {
            maxWidth: 420,
          },
        },
      }}
    >
      <DialogTitle textAlign="center">
        <Typography component="span" variant="h6" fontWeight="bold">
          Intensity
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Strength (1-5)
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ px: 2 }}>
        <Grid container={true} spacing={1.5} sx={{ mt: 1 }}>
          {intensityRange.map((intensity) => (
            <Grid key={intensity}>
              <Button
                color="primary"
                sx={(theme) => ({
                  fontSize: "1.2rem",
                  height: 46,
                  minWidth: "auto",
                  width: 46,
                  p: 0,
                  [theme.breakpoints.up("sm")]: {
                    height: 56,
                    width: 56,
                  },
                })}
                variant="contained"
                onClick={() => onSelect(intensity)}
              >
                {intensity}
              </Button>
            </Grid>
          ))}
        </Grid>
      </DialogContent>
    </Dialog>
  );
}
