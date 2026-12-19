/**
 * Results of the rice leaf disease photo AI (Ben's part of the F21DL group coursework).
 * Copied from the coursework's saved test results (results/cnn/report/r4_results_table.csv):
 * test accuracy on the same 166 held-out photos (116 plain white background, 50 field),
 * as a percentage. The fine-tuned ResNet18 is the mean of 3 seeds at learning rate 1e-4,
 * the best test accuracy (74.5%), the number on Ben's CV (Ben's call, 2026-12-19). The
 * setting picked on the validation set, 3e-4, scored 73.1%. Results only: the code stays private.
 */

export type Background = 'all' | 'white' | 'field';

export interface Model {
  id: string;
  /** Plain-words name for a non-technical reader. */
  name: string;
  /** A few words, for the small home page preview. */
  short: string;
  /** The technical name, for engineers. */
  tech: string;
  /** Test accuracy (%) on all photos, plain white background photos, field photos. */
  acc: Record<Background, number>;
  win?: boolean;
}

export const MODELS: Model[] = [
  { id: 'rf', short: 'Pixels, trees', name: 'Decision trees on raw pixels', tech: 'Random forest, 64×64 pixels', acc: { all: 46.4, white: 49.1, field: 40.0 } },
  { id: 'mlp', short: 'Pixels, network', name: 'Simple neural network on raw pixels', tech: 'MLP, 64×64 pixels', acc: { all: 47.0, white: 51.7, field: 36.0 } },
  { id: 'frozen', short: 'Not retrained', name: 'Ready-made image AI, not retrained', tech: 'ResNet18, frozen backbone', acc: { all: 52.4, white: 56.0, field: 44.0 } },
  { id: 'small', short: 'From scratch', name: 'Small image AI, trained from scratch', tech: 'Small CNN, 1.2M parameters', acc: { all: 65.1, white: 72.4, field: 48.0 } },
  { id: 'ft', short: 'Retrained AI', name: 'Ready-made image AI, retrained on leaves', tech: 'ResNet18, fine-tuned, 3 seeds', acc: { all: 74.5, white: 77.9, field: 66.7 }, win: true },
];

/** Guessing one of five diseases at random. */
export const CHANCE = 20;

export const DISEASES = ['Brown Spot', 'Leaf Scald', 'Rice Blast', 'Rice Tungro', 'Sheath Blight'] as const;

export const VIEWS: { id: Background; label: string; photos: number; read: string }[] = [
  { id: 'all', label: 'All photos', photos: 166, read: 'Retraining a ready-made image AI on leaves won: 74.5% right, against 20% by guessing.' },
  { id: 'white', label: 'Plain background', photos: 116, read: 'On a plain white background the winner gets 78% of leaves right.' },
  { id: 'field', label: 'In the field', photos: 50, read: 'Photos taken in a real field are harder: every design drops, and the winner falls to 67%.' },
];
