"use client";

import { DarkMode, LightMode } from "@mui/icons-material";
import {
  Container,
  Typography,
  IconButton,
  Stack,
  ThemeProvider,
  CssBaseline,
} from "@mui/material";
import { useState, useEffect, useEffectEvent, useLayoutEffect } from "react";
import {
  ClearSession,
  Contractions,
  IntensityModal,
  Summary,
  Toggle,
} from "@/components";
import { useLocalStorage } from "@/hooks";
import { createTheme } from "@/theme";
import type { Contraction } from "@/types";

export default function HomePage() {
  const [contractions, setContractions] = useLocalStorage<Contraction[]>(
    "contractions-pwa-final",
    [],
  );
  const [isDarkMode, setIsDarkMode] = useLocalStorage("theme-pwa-final", false);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && startTime) {
      interval = setInterval(
        () => setElapsedTime(Math.floor((Date.now() - startTime) / 1000)),
        1000,
      );
    }

    return () => clearInterval(interval);
  }, [isActive, startTime]);

  const [mounted, setMounted] = useState<boolean>(false);
  const afterMount = useEffectEvent(() => {
    setMounted(true);
  });
  useLayoutEffect(() => {
    afterMount();
  }, []);

  if (!mounted) {
    return null;
  }

  function formatTime(timeInSeconds: number) {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
  }

  function triggerHaptic(pattern: number | number[]) {
    if (typeof window !== "undefined" && window.navigator.vibrate) {
      window.navigator.vibrate(pattern);
    }
  }

  return (
    <ThemeProvider theme={createTheme(isDarkMode ? "dark" : "light")}>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ py: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" fontWeight="bold">
            The Contraction App
          </Typography>
          <IconButton onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Stack>
        <Summary contractions={contractions} formatTime={formatTime} />
        <Toggle
          elapsedTime={elapsedTime}
          isActive={isActive}
          formatTime={formatTime}
          onToggle={() => {
            triggerHaptic(isActive ? [50, 30, 50] : 70);

            if (isActive) {
              setIsActive(false);
              setShowModal(true);
            } else {
              setIsActive(true);
              setStartTime(Date.now());
            }
          }}
        />
        <Contractions
          contractions={contractions}
          formatTime={formatTime}
          onDeleteContraction={(contraction) =>
            setContractions((currentContractions) =>
              currentContractions.filter(
                (currentContraction) =>
                  currentContraction.id !== contraction.id,
              ),
            )
          }
          triggerHaptic={triggerHaptic}
        />
        <ClearSession onClear={() => setContractions([])} />
        <IntensityModal
          open={showModal}
          onSelect={(intensity) => {
            triggerHaptic(40);
            setContractions([
              ...contractions,
              {
                id: String(contractions.length + 1),
                start: new Date(startTime!).toISOString(),
                end: new Date().toISOString(),
                duration: elapsedTime,
                intensity,
              },
            ]);
            setElapsedTime(0);
            setIsActive(false);
            setShowModal(false);
            setStartTime(null);
          }}
        />
      </Container>
    </ThemeProvider>
  );
}
