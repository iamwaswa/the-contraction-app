"use client";

import { DeleteOutline } from "@mui/icons-material";
import {
  IconButton,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Rating,
} from "@mui/material";
import { Fragment } from "react";
import type { Contraction } from "@/types";

type ContractionsProps = {
  contractions: Contraction[];
  formatTime(timeInSeconds: number): string;
  onDeleteContraction(contraction: Contraction): void;
  triggerHaptic(pattern: number | number[]): void;
};

export function Contractions({
  contractions,
  formatTime,
  onDeleteContraction,
  triggerHaptic,
}: ContractionsProps) {
  return (
    <TableContainer
      component={Paper}
      elevation={1}
      sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1 }}
    >
      <Table size="small">
        <TableHead>
          <TableRow sx={{ bgcolor: "action.hover" }}>
            <TableCell sx={{ fontSize: 10 }}>Start</TableCell>
            <TableCell sx={{ fontSize: 10 }}>Duration</TableCell>
            <TableCell sx={{ fontSize: 10 }}>Intensity</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {contractions.map((_, index, array) => {
            const contraction = array[array.length - 1 - index];
            const previousContraction = array[array.length - 2 - index];

            return (
              <Fragment key={contraction.id}>
                <TableRow>
                  <TableCell>
                    {new Date(contraction.start).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </TableCell>
                  <TableCell>{formatTime(contraction.duration)}</TableCell>
                  <TableCell>
                    <Rating
                      defaultValue={contraction.intensity}
                      disabled={true}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => {
                        triggerHaptic(30);
                        onDeleteContraction(contraction);
                      }}
                    >
                      <DeleteOutline fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
                {index < array.length - 1 && (
                  <TableRow>
                    <TableCell align="center" colSpan={4} sx={{ py: 2 }}>
                      {formatTime(
                        Math.round(
                          (new Date(contraction.start).getTime() -
                            new Date(previousContraction.start).getTime()) /
                            1000,
                        ),
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
