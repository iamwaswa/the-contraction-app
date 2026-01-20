export const intensityRange = [1, 2, 3, 4, 5] as const;

export type Contraction = {
  /** The unique identifier (usually the timestamp or a UUID) */
  id: string;
  /** ISO string representing when the contraction started */
  start: string;
  /** ISO string representing when the contraction ended */
  end: string;
  /** Duration of the contraction in seconds */
  duration: number;
  /** Intensity rating from 1 (mild) to 5 (strong) */
  intensity: (typeof intensityRange)[number];
  /** Optional notes for symptoms like "water broke" or "back labor" */
  notes?: string;
};
